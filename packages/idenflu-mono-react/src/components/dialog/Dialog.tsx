import * as React from "react";
import { cva } from "class-variance-authority";
import { useClientLayoutEffect } from "../../shared/use-client-layout-effect";
import { lockDialogScroll } from "../../shared/dialog-scroll-lock";
import { useEscapeLayer } from "../../shared/escape-layer";
import { Size } from "../../shared/types";

type DismissibleProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export type DialogProps = DismissibleProps & {
  modal?: boolean;
  closeOnBackdrop?: boolean;
  variant?: "default" | "divided";
  size?: Size | number;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
} & Omit<React.DialogHTMLAttributes<HTMLDialogElement>, "open" | "onClose">;

const dialogClasses = cva("idsDialog-root", {
  variants: {
    variant: {
      default: null,
      divided: "idsDialog-divided",
    },
  },
});

const revealDialogFocus = (
  dialog: HTMLDialogElement,
  target: HTMLElement,
  variant: DialogProps["variant"]
) => {
  const isDrawer = dialog.classList.contains("drawer");
  if (isDrawer && variant !== "divided") return;
  const content = target.closest<HTMLElement>(".idsDialog-content");
  if (
    content?.parentElement !== dialog ||
    target === content ||
    target.closest("dialog, [popover]") !== dialog
  )
    return;
  const scroller = isDrawer ? dialog : content;
  const bounds = scroller.getBoundingClientRect();
  let top = bounds.top + scroller.clientTop;
  let bottom = top + scroller.clientHeight;
  if (isDrawer) {
    const titleRegion = dialog.querySelector(
      ":scope > :is(.idsDialog-title, .drawer-header, header:has(.idsDialog-title))"
    );
    const actions = dialog.querySelector(":scope > .idsDialog-actions");
    top = titleRegion?.getBoundingClientRect().bottom ?? bounds.top;
    bottom = actions?.getBoundingClientRect().top ?? bounds.bottom;
  }
  const field = target.getBoundingClientRect();
  if (field.top < top) scroller.scrollTop -= top - field.top;
  else if (field.bottom > bottom) scroller.scrollTop += field.bottom - bottom;
};

/** Native dialog with modal focus wrapping and shared Escape-layer ordering. */
export const Dialog = ({
  open,
  onOpenChange,
  children,
  className,
  modal = true,
  closeOnBackdrop = false,
  variant = "default",
  size,
  style,
  initialFocusRef,
  onClick,
  onFocus,
  onKeyDown,
  onPointerDownCapture,
  onPointerCancelCapture,
  ...props
}: DialogProps) => {
  const customSize =
    typeof size === "number" ? { "--dialog-size": `${size}px` } : undefined;
  const ref = React.useRef<HTMLDialogElement>(null);
  const openedAsModal = React.useRef<boolean | null>(null);
  const activeModal = openedAsModal.current ?? modal;
  const backdropPointerDown = React.useRef(false);
  useClientLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      const lock = activeModal
        ? lockDialogScroll(dialog.ownerDocument)
        : undefined;
      try {
        if (!dialog.open) {
          if (activeModal) dialog.showModal();
          else dialog.show();
        }
        openedAsModal.current = activeModal;
        const target = initialFocusRef?.current;
        if (target && dialog.contains(target))
          target.focus({ preventScroll: true });
        lock?.restorePosition();
      } catch (error) {
        lock?.release();
        throw error;
      }
      return lock?.release;
    } else if (!open) {
      backdropPointerDown.current = false;
      openedAsModal.current = null;
      if (dialog.open) dialog.close();
    }
  }, [open, activeModal, initialFocusRef]);
  const isTopLayer = useEscapeLayer(open, ref, () => onOpenChange(false));
  const isBackdrop = (
    event:
      | React.MouseEvent<HTMLDialogElement>
      | React.PointerEvent<HTMLDialogElement>
  ) => {
    if (event.target !== event.currentTarget) return false;
    const bounds = event.currentTarget.getBoundingClientRect();
    return (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    );
  };
  return (
    <dialog
      {...props}
      aria-modal={props["aria-modal"] ?? (activeModal ? undefined : false)}
      ref={ref}
      className={dialogClasses({ variant, className })}
      data-size={size}
      style={customSize ? { ...customSize, ...style } : style}
      onFocus={(event) => {
        revealDialogFocus(event.currentTarget, event.target, variant);
        onFocus?.(event);
      }}
      onPointerDownCapture={(event) => {
        backdropPointerDown.current =
          closeOnBackdrop &&
          event.isPrimary &&
          event.button === 0 &&
          isBackdrop(event);
        onPointerDownCapture?.(event);
        if (event.defaultPrevented) backdropPointerDown.current = false;
      }}
      onPointerCancelCapture={(event) => {
        backdropPointerDown.current = false;
        onPointerCancelCapture?.(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.key !== "Tab" || !activeModal)
          return;
        const dialog = event.currentTarget;
        const focusable = [
          ...dialog.querySelectorAll<HTMLElement>(
            'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])'
          ),
        ].filter(
          (element) =>
            element.tabIndex >= 0 &&
            element.getClientRects().length &&
            getComputedStyle(element).visibility !== "hidden" &&
            !element.closest("[inert]")
        );
        const first = focusable[0],
          last = focusable[focusable.length - 1];
        if (!first) {
          event.preventDefault();
          dialog.focus();
        } else if (
          event.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === dialog)
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === last || document.activeElement === dialog)
        ) {
          event.preventDefault();
          first.focus();
        }
      }}
      onClick={(event) => {
        const beganOnBackdrop = backdropPointerDown.current;
        backdropPointerDown.current = false;
        onClick?.(event);
        if (
          !event.defaultPrevented &&
          event.detail > 0 &&
          closeOnBackdrop &&
          beganOnBackdrop &&
          isBackdrop(event)
        )
          onOpenChange(false);
      }}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        if (isTopLayer()) onOpenChange(false);
      }}
      onClose={(event) => {
        if (
          event.target === event.currentTarget &&
          open &&
          !event.currentTarget.open
        )
          onOpenChange(false);
      }}
    >
      {children}
    </dialog>
  );
};

export interface DialogTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  DialogTitleProps
>(({ as: Heading = "h2", className, ...props }, ref) => {
  return (
    <Heading
      {...props}
      ref={ref}
      className={cva("idsDialog-title")({ className })}
    />
  );
});

export const DialogContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      {...props}
      ref={ref}
      className={cva("idsDialog-content")({ className })}
    />
  );
});

export const DialogActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      {...props}
      ref={ref}
      className={cva("idsDialog-actions")({ className })}
    />
  );
});
