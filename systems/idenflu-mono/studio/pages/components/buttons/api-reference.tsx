import { Section } from "../../../components/Section";
import { publicAPINote, type APIPropertyRow } from "../../../public-api";
import { ReferenceTable } from "../field-api-table";

const buttonProps: readonly APIPropertyRow[] = [
  [
    "variant",
    "'default'",
    "강조 강도를 정합니다. default는 채운 버튼, outline은 테두리 버튼, ghost는 테두리 없는 버튼입니다. outline과 ghost는 호버와 눌림에서 color 계열의 옅은 배경을 표시하며 ghost가 더 은은합니다.",
  ],
  [
    "color",
    "'primary'",
    "색상 계열을 정합니다. primary는 기본 동작, secondary는 보조 동작, danger는 삭제 등 위험한 동작에 사용합니다.",
  ],
  [
    "size",
    "상위 컨트롤 크기 또는 'md'",
    "높이와 좌우 여백을 조정합니다. 값을 생략하면 상위 컨트롤의 크기를 따릅니다.",
  ],
  [
    "fullWidth",
    "false",
    "텍스트 버튼이 컨테이너 너비를 채웁니다. 기본 너비는 내용과 좌우 여백에 맞춥니다.",
  ],
  [
    "iconOnly",
    "false",
    "아이콘을 정사각형 버튼에 표시합니다. aria-label 또는 aria-labelledby로 동작의 이름을 지정합니다.",
  ],
  [
    "loading",
    "false",
    "스피너를 표시하고 버튼을 비활성화하며 aria-busy를 true로 설정합니다. 기존 레이블은 너비를 유지합니다.",
  ],
  [
    "children",
    "undefined",
    "버튼에 표시할 텍스트나 아이콘입니다. 동작을 드러내는 이름을 사용합니다.",
  ],
  ["type", "'button'", "폼 제출에는 submit, 폼 초기화에는 reset을 지정합니다."],
  ["disabled", "false", "버튼을 비활성화해 클릭과 키보드 포커스를 막습니다."],
  [
    "aria-label",
    "undefined",
    "화면에 보이는 텍스트 레이블이 없을 때 버튼의 접근 가능한 이름을 지정합니다.",
  ],
  [
    "onClick",
    "undefined",
    "버튼이 활성화될 때 호출되는 네이티브 클릭 이벤트 핸들러입니다.",
  ],
  [
    "ref",
    "undefined",
    "실제 HTMLButtonElement를 가리킵니다. 필요한 경우 ref.current?.focus()로 포커스를 이동할 수 있습니다.",
  ],
];

export const ButtonAPIReference = () => {
  return (
    <Section
      id="button-api"
      title="Button API"
      description="Button은 네이티브 button을 렌더링하며 HTML 버튼 속성과 ref를 전달합니다."
    >
      <p className="react-studio-caption">{publicAPINote}</p>
      <ReferenceTable
        label="Button 속성"
        contracts="Button"
        rows={buttonProps}
      />
    </Section>
  );
};
