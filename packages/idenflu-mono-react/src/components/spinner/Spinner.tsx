import * as React from "react";
import { NovaSpinner } from "../nova-spinner/NovaSpinner";
import { cva } from "class-variance-authority";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "neutral" | "inverse";
  variant?: "ring" | "dual" | "dots" | "bars" | "nova";
  label?: string;
  speed?: number;
}

const spinnerClasses = cva("idsSpinner-root", {
  variants: {
    size: {
      sm: "idsSpinner-sm",
      md: "idsSpinner-md",
      lg: "idsSpinner-lg",
    },
    color: {
      primary: "idsSpinner-primary",
      neutral: "idsSpinner-neutral",
      inverse: "idsSpinner-inverse",
    },
    variant: {
      ring: "idsSpinner-ring",
      dual: "idsSpinner-dual",
      dots: "idsSpinner-dots",
      bars: "idsSpinner-bars",
      nova: "idsSpinner-nova",
    },
  },
});

export const Spinner = ({
  size = "md",
  color = "primary",
  variant = "ring",
  label = "로딩 중",
  speed,
  className,
  style,
  ...props
}: SpinnerProps) => {
  if (variant === "nova")
    return (
      <NovaSpinner
        {...props}
        size={{ sm: 16, md: 24, lg: 32 }[size]}
        color={color === "primary" ? "neutral" : color}
        label={label}
        speed={speed}
        className={className}
        style={style}
      />
    );
  const marks = variant === "dots" || variant === "bars";
  const duration =
    speed !== undefined && Number.isFinite(speed) && speed > 0
      ? `${speed}ms`
      : undefined;
  return (
    <span
      {...props}
      role="status"
      aria-label={label}
      className={spinnerClasses({ size, color, variant, className })}
      style={
        { "--spinner-duration": duration, ...style } as React.CSSProperties
      }
    >
      {marks && (
        <>
          <span aria-hidden="true" className="idsSpinner-mark" />
          <span aria-hidden="true" className="idsSpinner-mark" />
          <span aria-hidden="true" className="idsSpinner-mark" />
        </>
      )}
    </span>
  );
};
