import * as React from "react";
import { Button } from "@idenflu/mono-react";
import { Section } from "./components/Section";

export function CodeContent({ code, label = "React 사용 예시 코드" }: { code: string; label?: string }) {
  const [message, setMessage] = React.useState("");
  return (
    <>
      <div
        className="react-studio-code"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        <pre>
          <code>{code}</code>
        </pre>
      </div>
      <div className="react-studio-row">
        <Button
          variant="outline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setMessage("코드를 복사했습니다.");
            } catch {
              setMessage("복사할 수 없습니다. 위 코드를 선택해 복사하세요.");
            }
          }}
        >
          코드 복사
        </Button>
        <span className="component-helper" role="status" hidden={!message}>
          {message}
        </span>
      </div>
    </>
  );
}
export function UsageExample({
  code,
  complete = false,
}: {
  code: string;
  complete?: boolean;
}) {
  return (
    <Section
      title="React 사용 예시"
      description={
        complete
          ? "데이터·상태·이벤트를 포함한 실행 가능한 TSX 예제입니다. 복사 후 내보낸 컴포넌트를 렌더링하세요."
          : "예제에서 사용하는 주요 속성과 작성 방법입니다."
      }
    >
      <CodeContent code={code} />
    </Section>
  );
}
