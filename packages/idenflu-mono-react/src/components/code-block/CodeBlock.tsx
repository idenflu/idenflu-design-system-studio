import * as React from "react";
import { Button } from "../button/Button";
import { formatCode } from "./format-code";
import { cva } from "class-variance-authority";

export interface CodeBlockProps {
  code: string;
  language: string;
  format?: "none" | "pretty";
  indentSize?: number;
  wrap?: boolean;
  copy?: boolean;
  maxHeight?: number | string;
  className?: string;
  "aria-label"?: string;
}

const codeBlockClasses = cva("idsCodeBlock-root", {
  variants: {
    wrap: {
      true: "idsCodeBlock-wrap",
    },
  },
});

export const CodeBlock = ({
  code,
  language,
  format = "none",
  indentSize = 2,
  wrap = false,
  copy = false,
  maxHeight,
  className,
  "aria-label": ariaLabel,
}: CodeBlockProps) => {
  const normalizedLanguage = language.trim().toLowerCase();
  const isJson = format === "pretty" && normalizedLanguage === "json";
  const isXml = format === "pretty" && normalizedLanguage === "xml";
  const label =
    normalizedLanguage === "json" || normalizedLanguage === "xml"
      ? normalizedLanguage.toUpperCase()
      : language;
  const indent =
    Number.isSafeInteger(indentSize) && indentSize >= 0 ? indentSize : 2;
  const json = React.useMemo(
    () => (isJson ? formatCode(code, "json", indent) : code),
    [code, indent, isJson]
  );
  const [xml, setXml] = React.useState<{
    source: string;
    indent: number;
    text: string;
  }>();
  const [copyMessage, setCopyMessage] = React.useState("");

  // Use the same initial XML text on the server and during hydration.
  React.useEffect(() => {
    if (isXml)
      setXml({ source: code, indent, text: formatCode(code, "xml", indent) });
  }, [code, indent, isXml]);

  const text =
    isXml && xml?.source === code && xml.indent === indent ? xml.text : json;

  async function copyCode() {
    setCopyMessage("");
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("코드를 복사했습니다.");
    } catch {
      setCopyMessage("코드를 복사하지 못했습니다.");
    }
  }

  return (
    <div
      className={codeBlockClasses({
        wrap,
        className,
      })}
    >
      <div className="idsCodeBlock-header">
        <div className="idsCodeBlock-language">
          {label}
          {copy && <div role="status">{copyMessage}</div>}
        </div>
        {copy && (
          <Button
            className="idsCodeBlock-copy"
            variant="ghost"
            color="secondary"
            size="sm"
            onClick={copyCode}
          >
            코드 복사
          </Button>
        )}
      </div>
      <pre
        className="idsCodeBlock-body"
        style={{ maxHeight }}
        role="region"
        aria-label={ariaLabel ?? `${label} 코드`}
        tabIndex={0}
      >
        <code>{text}</code>
      </pre>
    </div>
  );
};
