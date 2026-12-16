import { Section } from "../../../components/Section";
import { ReferenceTable } from "../field-api-table";

export function APIReference() {
  return (
    <Section
      id="toast-api"
      numbered={false}
      title="Toast API"
      description={"Toast의 표시와 표시 기간은 호출부에서 관리합니다. 닫기 버튼은 onDismiss를 전달할 때 나타납니다."}
    >
      <ReferenceTable
        label="Toast 속성"
        contracts="Toast"
        rows={[
          ["children", "undefined", "사용자에게 전달할 알림 메시지입니다."],
          ["severity", "info", "danger를 지정하면 기본 접근성 역할이 alert로 바뀌고, 그 외 상태는 status를 사용합니다."],
          ["action", "undefined", "되돌리기나 자세히 보기 등의 동작을 배치합니다."],
          ["onDismiss", "undefined", "닫기 버튼을 누르면 호출합니다. 호출부에서 알림을 제거합니다."],
          ["role", "severity에 따라 alert 또는 status", "메시지의 우선순위에 맞는 역할을 명시할 수 있습니다."],
        ]}
      />
    </Section>
  );
}
