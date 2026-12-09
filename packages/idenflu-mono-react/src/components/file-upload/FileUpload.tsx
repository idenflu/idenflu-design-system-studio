import * as React from "react";
import { cva } from "class-variance-authority";
import { XIcon } from "../../icons";
import { RequiredMark } from "../../shared/RequiredMark";
import { Divider } from "../divider/Divider";
import { IconButton } from "../icon-button/IconButton";

export interface FileUploadProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "onChange"
  > {
  label?: React.ReactNode;
  triggerLabel?: React.ReactNode;
  hideLabel?: boolean;
  labelPosition?: "top" | "left";
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  containerClassName?: string;
  onFilesChange?: (files: File[]) => void;
  onInvalidFiles?: (message: string) => void;
  maxSizeBytes?: number;
}

const rootClasses = cva("idsField-root idsFileUpload-root", {
  variants: {
    labelPosition: {
      top: null,
      left: "idsField-horizontal idsControl",
    },
    hideLabel: { true: "idsField-labelHidden", false: null },
  },
});

function setInputFiles(input: HTMLInputElement, files: File[]) {
  if (files.length === 0) {
    input.value = "";
    return;
  }
  const transfer = new DataTransfer();
  files.forEach((file) => transfer.items.add(file));
  input.files = transfer.files;
}

export const FileUpload = ({
  label = "첨부 파일",
  triggerLabel = "파일 선택",
  hideLabel = false,
  labelPosition = "top",
  helperText,
  error,
  onFilesChange,
  onInvalidFiles,
  maxSizeBytes,
  disabled,
  required,
  id: providedId,
  containerClassName,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: FileUploadProps) => {
  const generatedId = React.useId();
  const id = providedId || generatedId;
  const input = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const showDragHint = dragging && !disabled;
  const [files, setFiles] = React.useState<File[]>([]);
  const [validationError, setValidationError] = React.useState("");
  const message = validationError || error;
  const hasError = message != null && message !== false && message !== "";
  const helperId = `${id}-help`;
  const errorId = `${id}-error`;
  const described =
    [describedBy, hasError ? errorId : helperText != null && helperId]
      .filter(Boolean)
      .join(" ") || undefined;
  const effectiveLabelPosition = hideLabel ? "top" : labelPosition;
  React.useEffect(() => {
    const form = input.current?.form;
    if (!form) return;
    let active = true;
    const reset = (event: Event) => {
      queueMicrotask(() => {
        if (active && !event.defaultPrevented) {
          input.current?.setCustomValidity("");
          setFiles([]);
          setValidationError("");
        }
      });
    };
    form.addEventListener("reset", reset);
    return () => {
      active = false;
      form.removeEventListener("reset", reset);
    };
  }, []);
  const validate = (next: File[]) => {
    const accept = (props.accept || "")
      .split(",")
      .map((token) => token.trim().toLowerCase())
      .filter(Boolean);
    const matches = (file: File) =>
      !accept.length ||
      accept.some((token) =>
        token.startsWith(".")
          ? file.name.toLowerCase().endsWith(token)
          : token.endsWith("/*")
          ? file.type.toLowerCase().startsWith(token.slice(0, -1))
          : file.type.toLowerCase() === token
      );
    const message = next.some((file) => !matches(file))
      ? "지원하지 않는 파일 형식입니다."
      : maxSizeBytes != null && next.some((file) => file.size > maxSizeBytes)
      ? "파일 크기가 허용 범위를 초과합니다."
      : "";
    setValidationError(message);
    input.current?.setCustomValidity(message);
    if (message) {
      if (input.current) input.current.value = "";
      setFiles([]);
      onInvalidFiles?.(message);
      onFilesChange?.([]);
      return false;
    }
    setFiles(next);
    onFilesChange?.(next);
    return true;
  };
  const removeFile = (index: number) => {
    const element = input.current;
    if (!element || disabled) return;
    const next = files.filter((_, fileIndex) => fileIndex !== index);
    setInputFiles(element, next);
    element.setCustomValidity("");
    element.focus();
    setFiles(next);
    setValidationError("");
    onFilesChange?.(next);
  };

  return (
    <div
      className={rootClasses({
        labelPosition: effectiveLabelPosition,
        hideLabel,
        className: containerClassName,
      })}
      data-size={effectiveLabelPosition === "left" ? "md" : undefined}
    >
      <label className="idsField-label" htmlFor={id}>
        {label}
        {required && !hideLabel && <RequiredMark />}
      </label>
      <div className="idsField-body">
        <div
          className="idsFileUpload-dropzone"
          data-dragging={showDragHint ? "" : undefined}
          onDragOver={(event) => {
            if (!disabled && event.dataTransfer.types.includes("Files")) {
              event.preventDefault();
              setDragging(true);
            }
          }}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node))
              setDragging(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            if (disabled || !input.current) return;
            const dropped = Array.from(event.dataTransfer.files);
            if (dropped.length === 0) return;
            const next = props.multiple ? dropped : dropped.slice(0, 1);
            if (!validate(next)) return;
            setInputFiles(input.current, next);
          }}
        >
          <div className="idsFileUpload-picker">
            <span
              className="idsFileUpload-trigger idsControl idsButton-root idsButton-outline idsButton-primary"
              data-size="md"
            >
              <span aria-hidden="true">{triggerLabel}</span>
              <input
                {...props}
                ref={input}
                id={id}
                type="file"
                required={required}
                disabled={disabled}
                className={
                  className
                    ? `idsFileUpload-input ${className}`
                    : "idsFileUpload-input"
                }
                aria-describedby={described}
                aria-invalid={hasError ? true : ariaInvalid}
                onChange={(event) =>
                  validate(Array.from(event.currentTarget.files || []))
                }
              />
            </span>
            <p className="idsFileUpload-dragHint" aria-live="polite">
              {showDragHint ? "마우스를 놓으면 파일이 업로드 됩니다." : null}
            </p>
          </div>
          {files.length > 0 && (
            <>
              <Divider
                className="idsFileUpload-divider"
                orientation="vertical"
                decorative
              />
              <ul
                className="idsFileUpload-result"
                aria-label="선택한 파일"
                role="list"
              >
                {files.map((file, index) => (
                  <li
                    className="idsFileUpload-file"
                    key={`${file.name}-${index}`}
                  >
                    <strong className="idsFileUpload-fileName">
                      {file.name}
                    </strong>
                    <IconButton
                      className="idsFileUpload-remove"
                      label={`${file.name} 제거`}
                      color="danger"
                      size="sm"
                      disabled={disabled}
                      onClick={() => removeFile(index)}
                    >
                      <XIcon />
                    </IconButton>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        {hasError ? (
          <p
            id={errorId}
            className="idsFileUpload-error idsField-helper idsField-error"
            role="alert"
          >
            {message}
          </p>
        ) : (
          helperText != null && (
            <p id={helperId} className="idsField-helper">
              {helperText}
            </p>
          )
        )}
      </div>
    </div>
  );
};
