import * as React from "react";
import { cva } from "class-variance-authority";
import { feedbackIconNames } from "../../shared/status-icons";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { XIcon } from "../../icons";

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  severity?: "info" | "success" | "warning" | "danger";
  variant?: "default" | "fill";
  icon?: React.ReactNode;
  action?: React.ReactNode;
  onDismiss?: () => void;
}

const toastClasses = cva("idsToast-root", {
  variants: {
    severity: {
      info: "idsToast-info",
      success: "idsToast-success",
      warning: "idsToast-warning",
      danger: "idsToast-danger",
    },
    variant: {
      default: null,
      fill: "idsToast-fill",
    },
  },
});

export const Toast = ({
  children,
  severity = "info",
  variant = "default",
  icon,
  action,
  onDismiss,
  className,
  role,
  ...props
}: ToastProps) => {
  const indicator =
    icon === undefined ? <Icon name={feedbackIconNames[severity]} /> : icon;

  return (
    <div
      aria-atomic="true"
      {...props}
      role={role || (severity === "danger" ? "alert" : "status")}
      className={toastClasses({ severity, variant, className })}
    >
      {indicator != null && indicator !== false && (
        <span className="idsToast-icon" aria-hidden="true">
          {indicator}
        </span>
      )}
      <p className="idsToast-message">{children}</p>
      {action && <div className="idsToast-action">{action}</div>}
      {onDismiss && (
        <IconButton
          className="idsToast-dismiss"
          label="알림 닫기"
          onClick={onDismiss}
        >
          <XIcon />
        </IconButton>
      )}
    </div>
  );
};
