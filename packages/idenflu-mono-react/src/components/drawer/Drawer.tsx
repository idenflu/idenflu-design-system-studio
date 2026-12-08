import * as React from "react";
import { type DialogProps, Dialog, DialogContent } from "../dialog/Dialog";
import { Size } from "../../shared/types";

export type DrawerSide = "right" | "left" | "top" | "bottom";

export type DrawerSize = Size | "full";

export type DrawerProps = Omit<DialogProps, "size"> & {
  /** Physical edge from which the panel opens. */
  side?: DrawerSide;
  /** Width for left/right, height for top/bottom. Numbers are pixels. */
  size?: DrawerSize | number;
};

/** Edge-aligned modal. Use divided sections to keep actions outside the scroll area. */
export const Drawer = ({
  className = "",
  closeOnBackdrop = true,
  side = "right",
  size = "md",
  style,
  ...props
}: DrawerProps) => {
  const customSize =
    typeof size === "number" ? { "--drawer-size": `${size}px` } : undefined;
  return (
    <Dialog
      {...props}
      closeOnBackdrop={closeOnBackdrop}
      data-side={side}
      data-drawer-size={typeof size === "number" ? undefined : size}
      style={{ ...customSize, ...style }}
      className={`demo-drawer drawer${className ? ` ${className}` : ""}`}
    />
  );
};

export const DrawerHeader = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className = "", ...props }, ref) => {
  return (
    <header
      {...props}
      ref={ref}
      className={`drawer-header${className ? ` ${className}` : ""}`}
    />
  );
});

export const DrawerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => {
  return (
    <DialogContent
      {...props}
      ref={ref}
      className={`drawer-body${className ? ` ${className}` : ""}`}
    />
  );
});

export const DrawerFooter = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className = "", ...props }, ref) => {
  return (
    <footer
      {...props}
      ref={ref}
      className={`idsDialog-actions drawer-footer${
        className ? ` ${className}` : ""
      }`}
    />
  );
});
