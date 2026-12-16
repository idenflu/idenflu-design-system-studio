import { Section } from "../../../components/Section";
import { ReferenceTable } from "../field-api-table";

export function APIReference() {
  return (
    <Section
      id="file-upload-api"
      numbered={false}
      title="FileUpload API"
      description={"파일 선택과 드래그앤드롭에 같은 검증 규칙을 적용합니다. 폼으로 제출하려면 파일 입력에 name을 지정합니다."}
    >
      <ReferenceTable
        label="FileUpload 속성"
        contracts="FileUpload"
        rows={[
          ["label", "첨부 파일", "파일 입력의 레이블입니다."],
          ["triggerLabel", "파일 선택", "파일을 선택하는 화면의 버튼 문구입니다."],
          ["hideLabel", "false", "화면에서 레이블을 숨기고 접근 가능한 이름은 유지합니다."],
          ["accept", "undefined", "허용할 MIME 타입, 와일드카드 MIME 타입, 확장자를 쉼표로 구분합니다."],
          ["maxSizeBytes", "undefined", "파일 하나에 허용하는 최대 바이트 수입니다."],
          ["multiple", "false", "여러 파일을 한 번에 선택할 수 있습니다."],
          ["name / form", "undefined", "제출 필드의 이름과 필요한 경우 연결할 폼의 ID를 지정합니다."],
          ["required / disabled", "false", "파일을 필수 입력으로 지정하거나 파일 선택과 제거를 막습니다."],
          ["helperText / error", "undefined", "입력 도움말과 외부 오류 메시지를 연결합니다. 파일 검증 오류가 외부 오류보다 우선합니다."],
          ["onFilesChange", "undefined", "선택하거나 제거한 뒤 현재 파일 배열을 전달합니다. 검증에 실패하면 빈 배열을 전달합니다."],
          ["onInvalidFiles", "undefined", "파일 유형 또는 크기 검증에 실패하면 오류 메시지를 전달합니다."],
        ]}
      />
    </Section>
  );
}
