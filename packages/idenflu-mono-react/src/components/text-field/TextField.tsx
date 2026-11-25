import * as React from "react";
import { cva } from "class-variance-authority";
import { RequiredMark } from "../../shared/RequiredMark";
import { classes } from "../../shared/classes";
import { type Size, type Alignment } from "../../shared/types";
import { Icon } from "../icon/Icon";
import { useInputClear } from "./useInputClear";

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  label: React.ReactNode;
  /** Keep the label accessible while hiding it visually. */
  hideLabel?: boolean;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /** Show the clear button for text and search inputs. Defaults to true for search. */
  clearable?: boolean;
  /** Custom trailing action. Replaces the clear button and appears alongside the password visibility button. */
  action?: React.ReactNode;
  prefixDecorative?: boolean;
  suffixDecorative?: boolean;
  labelPosition?: "top" | "left";
  alignment?: Alignment;
  size?: Size;
  containerClassName?: string;
}

const rootClasses = cva("idsTextField-root", {
  variants: {
    labelPosition: {
      top: "idsTextField-vertical",
      left: "idsTextField-horizontal",
    },
    hideLabel: { true: "idsTextField-labelHidden", false: null },
    alignment: {
      start: "idsTextField-alignStart",
      center: "idsTextField-alignCenter",
      end: "idsTextField-alignEnd",
    },
  },
});

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      id,
      label,
      hideLabel = false,
      helperText,
      error,
      prefix,
      suffix,
      clearable,
      action,
      prefixDecorative = false,
      suffixDecorative = false,
      labelPosition = "top",
      alignment,
      size = "md",
      containerClassName,
      className,
      "aria-describedby": describedBy,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref
  ) {
    const generated = React.useId();
    const inputId = id || `field-${generated}`;
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current!);

    const { type, required, disabled } = props;
    const inputType = type?.toLowerCase() || "text";
    const isSearch = inputType === "search";
    const isPassword = inputType === "password";
    const automaticClear =
      (inputType === "text" || isSearch) &&
      (clearable ?? isSearch) &&
      action == null;
    const fallbackClearLabel = isSearch ? "검색어 지우기" : "입력값 지우기";
    const inputClear = useInputClear(inputRef, automaticClear, props);
    const [passwordVisible, setPasswordVisible] = React.useState(false);
    if (passwordVisible && (!isPassword || disabled)) setPasswordVisible(false);

    const grouped =
      prefix != null ||
      suffix != null ||
      action != null ||
      automaticClear ||
      isPassword;
    const helperId = `${inputId}-help`;
    const errorId = `${inputId}-error`;
    const prefixId =
      prefix != null && !prefixDecorative ? `${inputId}-prefix` : undefined;
    const suffixId =
      suffix != null && !suffixDecorative ? `${inputId}-suffix` : undefined;
    const described =
      [
        describedBy,
        prefixId,
        suffixId,
        helperText != null && helperId,
        error != null && errorId,
      ]
        .filter(Boolean)
        .join(" ") || undefined;
    return (
      <div
        className={rootClasses({
          labelPosition: hideLabel ? "top" : labelPosition,
          hideLabel,
          alignment,
          className: containerClassName,
        })}
      >
        <label className="idsTextField-label" htmlFor={inputId}>
          {label}
          {required && !hideLabel && <RequiredMark />}
        </label>
        <div className="idsTextField-body">
          <div
            className={classes(
              "idsControl",
              "idsTextField-control",
              grouped && "idsTextField-group"
            )}
            data-size={size}
          >
            {prefix != null && (
              <span
                id={prefixId}
                aria-hidden={prefixDecorative || undefined}
                className="idsTextField-prefix"
              >
                {prefix}
              </span>
            )}
            <input
              {...props}
              type={passwordVisible ? "text" : type}
              ref={inputRef}
              onChange={inputClear.onChange}
              id={inputId}
              aria-invalid={error != null ? true : ariaInvalid}
              aria-describedby={described}
              className={classes("idsTextField-input", className)}
            />
            {suffix != null && (
              <span
                id={suffixId}
                aria-hidden={suffixDecorative || undefined}
                className="idsTextField-suffix"
              >
                {suffix}
              </span>
            )}
            {automaticClear ? (
              <button
                type="button"
                className="idsTextField-action idsTextField-clear"
                aria-label={
                  typeof label === "string"
                    ? `${label} 지우기`
                    : fallbackClearLabel
                }
                hidden={!inputClear.canClear}
                onMouseDown={(event) => event.preventDefault()}
                onClick={inputClear.clear}
              >
                <Icon name="x" />
              </button>
            ) : (
              action
            )}
            {isPassword && (
              <button
                type="button"
                className="idsTextField-action"
                disabled={disabled}
                aria-controls={inputId}
                aria-label={`${
                  typeof label === "string" ? label : "비밀번호"
                } ${passwordVisible ? "숨기기" : "표시"}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                <Icon
                  name={passwordVisible ? "visibility-off" : "visibility"}
                />
              </button>
            )}
          </div>
          {helperText != null && (
            <p
              className="idsTextField-helper"
              id={helperId}
              style={{ marginTop: "var(--space-1)" }}
            >
              {helperText}
            </p>
          )}
          {error != null && (
            <p className="idsTextField-error" id={errorId}>
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }
);
