import { useControlSize } from "../../shared/control-size";
import * as React from "react";
import { cva } from "class-variance-authority";
import { type Size } from "../../shared/types";
import { Spinner } from "../spinner/Spinner";

export type ButtonVariant = "default" | "outline" | "ghost";
export type ButtonColor = "primary" | "secondary" | "danger";
export type ButtonSize = Size;

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  fullWidth?: boolean;
  iconOnly?: boolean;
  loading?: boolean;
}

const buttonClasses = cva("idsControl idsButton-root", {
  variants: {
    variant: {
      default: "idsButton-default",
      outline: "idsButton-outline",
      ghost: "idsButton-ghost",
    },
    color: {
      primary: "idsButton-primary",
      secondary: "idsButton-secondary",
      danger: "idsButton-danger",
    },
    fullWidth: { true: "idsButton-fullWidth", false: null },
    iconOnly: { true: "idsButton-icon", false: null },
    loading: { true: "idsButton-loading", false: null },
  },
});

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "default",
      color = "primary",
      size: sizeProp,
      fullWidth = false,
      iconOnly = false,
      loading = false,
      disabled,
      children,
      className,
      type = "button",
      ...props
    },
    ref
  ) {
    const size = useControlSize(sizeProp);
    return (
      <button
        {...props}
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || props["aria-busy"]}
        data-size={size}
        className={buttonClasses({
          variant,
          color,
          fullWidth,
          iconOnly,
          loading,
          className,
        })}
      >
        {loading ? (
          <>
            <span className="idsButton-loadingLabel">{children}</span>
            <Spinner
              size="sm"
              color="neutral"
              aria-hidden="true"
              className="idsButton-spinner"
            />
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);
