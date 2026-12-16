import { Section } from "../../../components/Section";
import { ReferenceTable } from "../field-api-table";

export function APIReference() {
  return (
    <Section
      id="code-block-api"
      numbered={false}
      title="CodeBlock API"
      description={"텍스트를 코드로 표시하고, 필요할 때 현재 표시된 코드를 복사할 수 있습니다."}
    >
      <ReferenceTable
        label="CodeBlock 속성"
        contracts="CodeBlock"
        rows={[
          ["code", "필수", "표시할 코드 문자열입니다."],
          ["language", "필수", "코드 영역의 언어 레이블이며 pretty 포맷의 적용 대상을 결정합니다."],
          ["format", "none", "pretty를 지정하면 유효한 JSON과 XML에 줄바꿈과 들여쓰기를 적용합니다."],
          ["indentSize", "2", "pretty 포맷의 들여쓰기 너비입니다. 0 이상의 정수를 받습니다."],
          ["copy", "false", "표시된 텍스트를 클립보드에 복사하는 버튼과 결과 안내를 제공합니다."],
          ["aria-label", "언어 + 코드", "코드 영역에 접근 가능한 이름을 지정합니다."],
        ]}
      />
    </Section>
  );
}
