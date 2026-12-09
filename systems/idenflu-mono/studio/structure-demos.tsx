import { PopupAlignDemos } from "./convenience-api-demos";
import * as React from "react";
import {
  Grid,
  Badge,
  Button,
  Checkbox,
  Chip,
  DropdownMenu,
  DropdownMenuDivider,
  DropdownMenuItem,
  Icon,
  List,
  ListItem,
  Popover,
  Radio,
  SelectableList,
  SelectableListItem,
  Stepper,
  Switch,
  TextArea,
  TextField,
  Tree,
} from "@idenflu/mono-react";
import { Section } from "./demo-layout";
export { TableDemos } from "./table-demos";

const sizes = ["sm", "md", "lg"] as const;

export function SelectionDemos() {
  return (
    <>
      <SelectionExamples />
      <SelectionDescriptionExamples />
    </>
  );
}

function SelectionExamples() {
  const radioName = React.useId();
  const [selected, setSelected] = React.useState(["email"]);
  const choices = [
    { value: "email", label: "이메일 알림" },
    { value: "push", label: "푸시 알림" },
  ];
  return (
    <>
      <Section
        id="selection-controls"
        title="선택 컨트롤"
        description="복수 선택은 체크박스, 하나의 선택은 라디오, 즉시 반영되는 설정은 스위치로 표현합니다."
      >
        <Grid
          columns={{ base: 1, sm: 3 }}
          gap={6}
          alignItems="start"
          className="react-studio-size-grid"
        >
          <fieldset className="choice-group react-studio-example react-studio-stack">
            <legend>체크박스</legend>
            <Checkbox
              label="전체 선택"
              checked={selected.length === choices.length}
              indeterminate={
                selected.length > 0 && selected.length < choices.length
              }
              onChange={(event) =>
                setSelected(
                  event.target.checked ? choices.map((item) => item.value) : []
                )
              }
            />
            {choices.map((item) => (
              <Checkbox
                key={item.value}
                label={item.label}
                checked={selected.includes(item.value)}
                onChange={(event) => {
                  const checked = event.target.checked;
                  setSelected((current) =>
                    checked
                      ? [...current, item.value]
                      : current.filter((value) => value !== item.value)
                  );
                }}
              />
            ))}
            <Checkbox label="비활성 옵션" disabled />
          </fieldset>
          <fieldset className="choice-group react-studio-example react-studio-stack">
            <legend>라디오</legend>
            <Radio label="개인" name={radioName} defaultChecked />
            <Radio label="팀" name={radioName} />
            <Radio label="조직" name={radioName} />
            <Radio label="비활성" name={radioName} disabled />
          </fieldset>
          <fieldset className="choice-group react-studio-example react-studio-stack">
            <legend>스위치</legend>
            <Switch label="알림" defaultChecked />
            <Switch label="자동 저장" />
            <Switch label="비활성 스위치" disabled />
            <Switch label="켜진 비활성 스위치" disabled defaultChecked />
          </fieldset>
        </Grid>
      </Section>
      <Section
        title="스위치 사이즈"
        description="기본 크기는 md입니다. 트랙은 작고 가볍게, 클릭 영역은 같은 사이즈의 입력 컨트롤 높이로 유지합니다. 라벨을 누르거나 Tab·Space로 조작해보세요."
      >
        <Grid
          columns={{ base: 1, sm: 3 }}
          gap={6}
          alignItems="start"
          className="react-studio-size-grid"
        >
          {(
            [
              { size: "sm", track: "28 × 16", thumb: 12, target: 32 },
              { size: "md", track: "36 × 20", thumb: 16, target: 38 },
              { size: "lg", track: "44 × 24", thumb: 20, target: 44 },
            ] as const
          ).map((item) => (
            <fieldset
              key={item.size}
              className="choice-group react-studio-example react-studio-stack"
              aria-label={`${item.size.toUpperCase()} 스위치 예시`}
            >
              <legend>
                {item.size.toUpperCase()}
                {item.size === "md" ? " · 기본" : ""}
              </legend>
              <div>
                <p className="react-studio-caption">
                  트랙 {item.track}px · 핸들 {item.thumb}px
                </p>
                <p className="react-studio-caption">
                  클릭 영역 높이 {item.target}px
                </p>
              </div>
              <Switch size={item.size} label="이메일 알림" defaultChecked />
              <Switch size={item.size} label="자동 저장" />
              <Switch size={item.size} label="비활성 · 꺼짐" disabled />
              <Switch
                size={item.size}
                label="비활성 · 켜짐"
                disabled
                defaultChecked
              />
            </fieldset>
          ))}
        </Grid>
      </Section>
      <Section title="선택 예시" description="알림 수신 여부를 선택합니다.">
        <div className="react-studio-row">
          <Checkbox label="메일로 받기" />
          <Switch label="일정 알림" />
        </div>
      </Section>
    </>
  );
}

function SelectionDescriptionExamples() {
  const frequencyName = React.useId();
  return (
    <Section
      id="selection-description"
      title="description 예시"
      description="선택했을 때 적용되는 내용을 라벨 아래에 설명할 수 있습니다."
    >
      <Grid
        columns={{ base: 1, sm: 3 }}
        gap={6}
        alignItems="start"
        className="react-studio-size-grid"
      >
        <fieldset className="choice-group react-studio-example react-studio-stack">
          <legend>체크박스</legend>
          <Checkbox
            label="프로젝트 소식 받기"
            description="새 기능과 주요 변경 사항을 이메일로 받습니다."
          />
        </fieldset>
        <fieldset className="choice-group react-studio-example react-studio-stack">
          <legend>라디오</legend>
          <Radio
            name={frequencyName}
            value="immediate"
            label="즉시 받기"
            description="새 알림이 생길 때마다 전송합니다."
            defaultChecked
          />
          <Radio
            name={frequencyName}
            value="weekly"
            label="주간 요약"
            description="매주 월요일에 지난주 알림을 한 번에 전송합니다."
          />
        </fieldset>
        <fieldset className="choice-group react-studio-example react-studio-stack">
          <legend>스위치</legend>
          <Switch
            label="마감 알림"
            description="마감 하루 전에 알림을 보냅니다."
            defaultChecked
          />
        </fieldset>
      </Grid>
    </Section>
  );
}

const treeLabels: Record<string, string> = {
  system: "디자인 시스템",
  brand: "브랜드 가이드",
  components: "컴포넌트",
  docs: "문서",
  about: "프로젝트 소개",
};
export function TreeDemos() {
  const [value, setValue] = React.useState("디자인 시스템");
  return (
    <>
      <Section
        title="계층 탐색"
        description="그룹은 접고 펼치며, 하위 항목을 선택해 현재 위치를 표시합니다."
      >
        <div className="react-studio-tree-sample">
          <Tree
            label="프로젝트 파일"
            defaultExpanded={["project", "design"]}
            defaultValue="system"
            onValueChange={(value) => setValue(treeLabels[value] || value)}
            items={[
              {
                value: "project",
                label: "프로젝트",
                children: [
                  {
                    value: "design",
                    label: "디자인",
                    children: [
                      { value: "system", label: "디자인 시스템" },
                      { value: "brand", label: "브랜드 가이드" },
                    ],
                  },
                  {
                    value: "development",
                    label: "개발",
                    children: [
                      { value: "components", label: "컴포넌트" },
                      { value: "docs", label: "문서" },
                    ],
                  },
                  { value: "about", label: "프로젝트 소개" },
                  { value: "archived", label: "보관된 파일", disabled: true },
                ],
              },
            ]}
          />
        </div>
        <p role="status" className="component-helper">
          선택: {value}
        </p>
      </Section>
      <Section
        title="루트 카테고리"
        description={
          'variant="category"는 자식이 있는 루트를 고정 제목으로 표시하고, 자식이 없는 루트는 선택 가능한 항목으로 표시합니다. 기본값은 "tree"입니다.'
        }
      >
        <div className="react-studio-tree-sample">
          <Tree
            label="카테고리 메뉴"
            variant="category"
            defaultExpanded={["category-design"]}
            defaultValue="category-system"
            items={[
              {
                value: "category-work",
                label: "업무 공간",
                children: [
                  {
                    value: "category-design",
                    label: "디자인",
                    children: [
                      { value: "category-system", label: "디자인 시스템" },
                      { value: "category-brand", label: "브랜드 가이드" },
                    ],
                  },
                ],
              },
              {
                value: "category-settings",
                label: "환경 설정",
                children: [
                  { value: "category-profile", label: "프로필" },
                  { value: "category-notifications", label: "알림 설정" },
                ],
              },
              { value: "category-help", label: "도움말" },
            ]}
          />
        </div>
      </Section>
      <Section
        title="아이콘이 있는 트리"
        description="각 항목의 종류를 아이콘으로 보조합니다."
      >
        <div className="react-studio-tree-sample">
          <Tree
            label="아이콘 프로젝트 메뉴"
            defaultExpanded={["workspace"]}
            defaultValue="list"
            items={[
              {
                value: "workspace",
                label: (
                  <span className="react-studio-icon-label">
                    <Icon name="grid" />
                    워크스페이스
                  </span>
                ),
                children: [
                  {
                    value: "list",
                    label: (
                      <span className="react-studio-icon-label">
                        <Icon name="list" />
                        프로젝트 목록
                      </span>
                    ),
                  },
                  {
                    value: "schedule",
                    label: (
                      <span className="react-studio-icon-label">
                        <Icon name="calendar" />
                        프로젝트 일정
                      </span>
                    ),
                  },
                ],
              },
            ]}
          />
        </div>
      </Section>
    </>
  );
}

const chipColors = [
  { color: "neutral", label: "기본" },
  { color: "primary", label: "강조" },
  { color: "secondary", label: "보조" },
  { color: "success", label: "성공" },
  { color: "warning", label: "주의" },
  { color: "danger", label: "위험" },
] as const;

function ChipColorExample({ color, label }: (typeof chipColors)[number]) {
  const [selected, setSelected] = React.useState(false);
  const [closableVisible, setClosableVisible] = React.useState(true);
  const focusPending = React.useRef(false);
  const focusAction = React.useCallback((button: HTMLButtonElement | null) => {
    if (button && focusPending.current) {
      focusPending.current = false;
      button.focus();
    }
  }, []);
  const toggleClosable = () => {
    focusPending.current = true;
    setClosableVisible((visible) => !visible);
  };

  return (
    <div
      className="react-studio-example react-studio-stack"
      role="group"
      aria-label={`${color} 칩 예제`}
    >
      <h3 className="react-studio-example-title">
        {label}
        <span className="react-studio-caption">{color}</span>
      </h3>
      <div className="react-studio-row">
        <Chip color={color} aria-pressed={false} tabIndex={-1}>
          일반
        </Chip>
        <Chip color={color} aria-pressed={true} tabIndex={-1}>
          Pressed
        </Chip>
        <Chip
          color={color}
          aria-pressed={selected}
          onClick={() => setSelected((value) => !value)}
        >
          토글
        </Chip>
        {closableVisible ? (
          <Chip
            color={color}
            closable
            removeLabel={`${label} 칩 제거`}
            onRemove={toggleClosable}
            ref={focusAction}
          >
            Closable
          </Chip>
        ) : (
          <Chip color={color} ref={focusAction} onClick={toggleClosable}>
            다시 표시
          </Chip>
        )}
      </div>
    </div>
  );
}

export function ChipDemos() {
  const [sortOrder, setSortOrder] = React.useState("최신순");
  const [selected, setSelected] = React.useState<string[]>(["디자인"]);
  const [recipients, setRecipients] = React.useState(["홍길동"]);
  const [recipient, setRecipient] = React.useState("");
  const recipientInput = React.useRef<HTMLInputElement>(null);
  const recipientId = React.useId();
  const [iconSelected, setIconSelected] = React.useState(false);
  const [componentSelected, setComponentSelected] = React.useState(false);
  const [previewSize, setPreviewSize] =
    React.useState<(typeof sizes)[number]>("md");
  const [squareSelected, setSquareSelected] = React.useState(false);
  const [roundSelected, setRoundSelected] = React.useState(false);
  return (
    <>
      <Section
        title="선택 칩"
        description="디자인, 개발, 마케팅 필터를 각각 켜고 끌 수 있습니다. Enter와 Space로도 동작합니다."
      >
        <div className="react-studio-row" role="group" aria-label="분야 필터">
          {["디자인", "개발", "마케팅"].map((name) => (
            <Chip
              key={name}
              aria-pressed={selected.includes(name)}
              onClick={() =>
                setSelected((current) =>
                  current.includes(name)
                    ? current.filter((item) => item !== name)
                    : [...current, name]
                )
              }
            >
              {name}
            </Chip>
          ))}
        </div>
        <p role="status" className="component-helper">
          {selected.length
            ? `선택: ${selected.join(", ")}`
            : "선택한 항목이 없습니다."}
        </p>
      </Section>
      <Section
        title="정렬 칩"
        description="최신순과 상태순 중 하나를 선택합니다."
      >
        <div className="react-studio-row" role="group" aria-label="정렬 기준">
          {["최신순", "상태순"].map((order) => (
            <Chip
              key={order}
              aria-pressed={sortOrder === order}
              onClick={() => setSortOrder(order)}
            >
              {order}
            </Chip>
          ))}
        </div>
      </Section>
      <Section
        title="모서리 스타일"
        description="기본 모서리와 알약 형태의 라운드를 비교합니다."
      >
        <div className="react-studio-row">
          <Chip
            aria-pressed={squareSelected}
            onClick={() => setSquareSelected((value) => !value)}
          >
            기본 선택
          </Chip>
          <Chip
            rounded
            color="primary"
            aria-pressed={roundSelected}
            onClick={() => setRoundSelected((value) => !value)}
          >
            라운드 선택
          </Chip>
        </div>
      </Section>
      <Section
        title="색상"
        description="색상마다 일반 고정, Pressed 고정, 토글, Closable 상태를 비교할 수 있습니다."
      >
        <Grid
          columns={{ base: 1, sm: 2, lg: 3 }}
          gap={6}
          alignItems="start"
          className="react-studio-size-grid react-studio-chip-palette"
        >
          {chipColors.map((item) => (
            <ChipColorExample key={item.color} {...item} />
          ))}
        </Grid>
      </Section>
      <Section
        title="비활성화"
        description="일반 칩, 선택된 칩, X가 있는 칩의 비활성 상태를 비교합니다."
      >
        <div
          className="react-studio-row"
          role="group"
          aria-label="비활성 칩 예제"
        >
          <Chip color="primary" disabled>
            비활성
          </Chip>
          <Chip color="primary" aria-pressed={true} disabled>
            Pressed 비활성
          </Chip>
          <Chip color="primary" closable disabled removeLabel="비활성 칩 제거">
            Closable 비활성
          </Chip>
        </div>
      </Section>
      <Section
        title="사이즈"
        description="SM, MD, LG의 기본 높이는 각각 20px, 24px, 28px입니다."
      >
        <div className="react-studio-row" role="group" aria-label="칩 크기">
          {sizes.map((size) => (
            <Chip
              key={size}
              className="react-studio-size-chip"
              size={size}
              aria-pressed={previewSize === size}
              onClick={() => setPreviewSize(size)}
            >
              {size.toUpperCase()}
            </Chip>
          ))}
        </div>
      </Section>
      <Section
        title="삭제 가능한 칩"
        description="수신자 이름을 입력하고 Enter로 추가합니다. 칩의 X를 눌러 제거할 수 있습니다."
      >
        <form
          className="react-studio-stack"
          onSubmit={(event) => {
            event.preventDefault();
            const name = recipient.trim();
            if (name) {
              setRecipients((current) =>
                current.includes(name) ? current : [...current, name]
              );
              setRecipient("");
            }
          }}
        >
          <label htmlFor={recipientId}>수신자</label>
          <div
            className="react-studio-row"
            style={{
              padding: "var(--space-2)",
              border: "1px solid var(--control-border)",
              borderRadius: "var(--control-radius)",
              background: "var(--field-background)",
            }}
          >
            {recipients.map((name) => (
              <Chip
                key={name}
                rounded
                closable
                removeLabel={`${name} 제거`}
                onRemove={() => {
                  setRecipients((current) =>
                    current.filter((item) => item !== name)
                  );
                  recipientInput.current?.focus();
                }}
              >
                {name}
              </Chip>
            ))}
            <input
              id={recipientId}
              ref={recipientInput}
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              style={{
                flex: "1 1 8rem",
                minWidth: 0,
                border: 0,
                background: "transparent",
                color: "var(--text)",
                font: "inherit",
              }}
            />
          </div>
          <div className="react-studio-row">
            <Button
              type="submit"
              variant="outline"
              disabled={!recipient.trim()}
            >
              추가
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setRecipients(["홍길동"]);
                setRecipient("");
              }}
            >
              초기화
            </Button>
          </div>
        </form>
      </Section>
      <Section
        title="아이콘이 있는 칩"
        description="아이콘은 분류의 의미를 보조하며 칩은 선택 상태를 유지합니다."
      >
        <div className="react-studio-row">
          <Chip
            aria-pressed={iconSelected}
            onClick={() => setIconSelected(!iconSelected)}
          >
            <Icon name="calendar" />
            일정 필터
          </Chip>
          <Chip
            aria-pressed={componentSelected}
            onClick={() => setComponentSelected(!componentSelected)}
          >
            <Icon name="grid" />
            컴포넌트
          </Chip>
        </div>
      </Section>
    </>
  );
}

export function ListDemos() {
  const [selected, setSelected] = React.useState("디자인 시스템");
  const [fillHeightSelection, setFillHeightSelection] = React.useState("디자인 시스템");
  const [showAllProjects, setShowAllProjects] = React.useState(false);
  const items = [
    {
      name: "디자인 시스템",
      description: "공통 컴포넌트와 사용 기준",
      state: "진행 중",
    },
    {
      name: "브랜드 가이드",
      description: "시각 언어와 브랜드 원칙",
      state: "검토 중",
    },
    {
      name: "웹사이트 개선",
      description: "웹사이트 사용 경험 개선",
      state: "대기",
    },
    {
      name: "보관된 프로젝트",
      description: "현재 선택할 수 없는 프로젝트",
      state: "보관",
      disabled: true,
    },
  ];
  return (
    <>
      <Section
        title="기본 목록"
        description="정보의 제목과 보조 상태를 함께 읽을 수 있도록 배치합니다."
      >
        <List>
          {items.slice(0, 3).map((item) => (
            <ListItem key={item.name}>
              <span>{item.name}</span>
              <span className="react-studio-list-state">{item.state}</span>
            </ListItem>
          ))}
        </List>
      </Section>
      <Section
        title="선택 목록"
        description="항목을 선택하면 현재 선택을 표시합니다. 사용할 수 없는 항목은 비활성으로 구분합니다."
      >
        <SelectableList aria-label="프로젝트 선택">
          {items.map((item) => (
            <SelectableListItem
              key={item.name}
              disabled={item.disabled}
              aria-current={selected === item.name ? true : undefined}
              onClick={() => setSelected(item.name)}
            >
              <span>
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </span>
              <span className="react-studio-list-state">{item.state}</span>
            </SelectableListItem>
          ))}
        </SelectableList>
        <p role="status" className="component-helper">
          선택: {selected}
        </p>
      </Section>
      <Section
        title="아이콘이 있는 목록"
        description="각 항목의 종류를 텍스트와 아이콘으로 함께 표시합니다."
      >
        <List>
          <ListItem>
            <span className="react-studio-icon-label">
              <Icon name="grid" />
              컴포넌트
            </span>
            <span>24개</span>
          </ListItem>
          <ListItem>
            <span className="react-studio-icon-label">
              <Icon name="calendar" />
              프로젝트 일정
            </span>
            <span>3개</span>
          </ListItem>
        </List>
      </Section>
      <Section
        id="list-max-height"
        title="최대 높이에서 스크롤"
        description="maxHeight를 128px로 지정하면 넘치는 항목은 목록 안에서 스크롤됩니다."
      >
        <List aria-label="최대 높이가 있는 프로젝트 목록" maxHeight={128}>
          {items.map((item) => (
            <ListItem key={item.name}>{item.name}</ListItem>
          ))}
        </List>
      </Section>
      <Section
        id="list-fill-height"
        title="남은 높이 채우기"
        description="fillHeight는 항목이 적어도 세로 Flex 컨테이너의 남은 높이를 채웁니다. 항목을 더 표시하면 목록 안에서 스크롤됩니다."
      >
        <div style={{ display: "flex", flexDirection: "column", height: "min(216px, 55vh)" }}>
          <div className="react-studio-row">
            <h3 id="fill-height-projects-title" className="react-studio-example-title">프로젝트 목록</h3>
            <Button size="sm" variant="outline" disabled={showAllProjects} onClick={() => setShowAllProjects(true)}>
              항목 더 보기
            </Button>
          </div>
          <SelectableList fillHeight aria-labelledby="fill-height-projects-title">
            {(showAllProjects ? items : items.slice(0, 2)).map((item) => (
              <SelectableListItem
                key={item.name}
                disabled={item.disabled}
                aria-current={fillHeightSelection === item.name ? true : undefined}
                onClick={() => setFillHeightSelection(item.name)}
              >
                {item.name}
              </SelectableListItem>
            ))}
          </SelectableList>
          <p role="status" className="component-helper" style={{ margin: 0 }}>
            선택: {fillHeightSelection}
          </p>
        </div>
      </Section>
    </>
  );
}

export function StepperDemos() {
  const [current, setCurrent] = React.useState(0);
  const steps = ["기본 정보", "팀원 초대", "확인"];
  return (
    <>
      <Section
        title="단계 진행"
        description="이전·다음 버튼으로 단계를 이동하며 현재 단계와 완료된 단계를 구분합니다."
      >
        <Stepper
          aria-label="프로젝트 생성 단계"
          steps={steps}
          currentStep={current}
        />
        <div className="step-panel">
          <strong>{steps[current]}</strong>
          <p>
            {current === 0
              ? "프로젝트 정보를 입력합니다."
              : current === 1
              ? "함께 작업할 팀원을 초대합니다."
              : "입력한 내용을 확인합니다."}
          </p>
        </div>
        <div className="react-studio-row">
          <Button
            variant="outline"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
          >
            이전
          </Button>
          <Button
            disabled={current === steps.length - 1}
            onClick={() => setCurrent(current + 1)}
          >
            다음
          </Button>
        </div>
      </Section>
      <Section
        title="아이콘이 있는 단계"
        description="단계 이름과 함께 아이콘을 표시합니다."
      >
        <Stepper
          aria-label="프로젝트 작업 단계"
          steps={[
            <span className="react-studio-icon-label">
              <Icon name="grid" />
              구성
            </span>,
            <span className="react-studio-icon-label">
              <Icon name="calendar" />
              일정
            </span>,
            <span className="react-studio-icon-label">
              <Icon name="check" />
              확인
            </span>,
          ]}
          currentStep={1}
        />
      </Section>
    </>
  );
}

export function MenuDemos() {
  const [feedback, setFeedback] = React.useState("");
  return (
    <>
      <Section
        title="작업 메뉴"
        description="관련 동작을 아이콘과 함께 메뉴에 묶습니다. 방향키로 이동하고 Enter로 선택하거나 Escape로 닫을 수 있습니다."
      >
        <div className="react-studio-row">
          <DropdownMenu
            trigger={<Button>더보기</Button>}
            label="작업 메뉴"
            onSelect={(value) => setFeedback(`${value} 동작을 선택했습니다.`)}
          >
            <DropdownMenuItem value="수정" icon={<Icon name="settings" />}>
              수정
            </DropdownMenuItem>
            <DropdownMenuItem value="복사" icon={<Icon name="copy" />}>
              복사
            </DropdownMenuItem>
            <DropdownMenuItem value="공유" disabled icon={<Icon name="link" />}>
              공유
            </DropdownMenuItem>
            <DropdownMenuDivider />
            <DropdownMenuItem
              value="삭제"
              color="danger"
              icon={<Icon name="trash" />}
            >
              삭제
            </DropdownMenuItem>
          </DropdownMenu>
        </div>
        <h3>항목 밀도</h3>
        <div className="react-studio-row">
          {(["sm", "md", "lg"] as const).map((density) => (
            <DropdownMenu
              key={density}
              density={density}
              trigger={<Button variant="outline">{density.toUpperCase()}</Button>}
              label={`${density.toUpperCase()} 작업 메뉴`}
              onSelect={(value) => setFeedback(`${value} 동작을 선택했습니다.`)}
            >
              <DropdownMenuItem value="수정">수정</DropdownMenuItem>
              <DropdownMenuItem value="복사">복사</DropdownMenuItem>
            </DropdownMenu>
          ))}
        </div>
        <p role="status" className="component-helper">
          {feedback}
        </p>
      </Section>
      <PopupAlignDemos kind="menu" />
    </>
  );
}

export function PopoverDemos() {
  const [open, setOpen] = React.useState(false),
    [description, setDescription] = React.useState(true),
    [status, setStatus] = React.useState(true),
    [message, setMessage] = React.useState("설명과 상태 표시 중");
  return (
    <>
      <Section
        title="설정 팝오버"
        description="현재 화면에서 간단한 설정을 바꾸고 적용 결과를 확인합니다."
      >
        <div className="react-studio-row">
          <Popover
            trigger={
              <Button variant="outline">
                <span className="react-studio-icon-label">
                  <Icon name="settings" />
                  표시 설정
                </span>
              </Button>
            }
            label="표시 설정"
            open={open}
            onOpenChange={setOpen}
          >
            <div className="react-studio-popover-body">
              <div className="react-studio-popover-heading">
                <strong>표시 설정</strong>
                <p>목록에서 볼 정보를 선택하세요.</p>
              </div>
              <div className="react-studio-popover-options">
                <Checkbox
                  label="설명"
                  checked={description}
                  onChange={(event) => setDescription(event.target.checked)}
                />
                <Checkbox
                  label="상태"
                  checked={status}
                  onChange={(event) => setStatus(event.target.checked)}
                />
              </div>
              <Button
                onClick={() => {
                  const labels = [
                    description && "설명",
                    status && "상태",
                  ].filter(Boolean);
                  setMessage(
                    labels.length
                      ? `${labels.join("과 ")} 표시 중`
                      : "표시할 추가 정보가 없습니다."
                  );
                  setOpen(false);
                }}
              >
                적용
              </Button>
            </div>
          </Popover>
        </div>
        <p role="status" className="component-helper">
          {message}
        </p>
      </Section>
      <PopupAlignDemos />
    </>
  );
}

export { DrawerDemos } from "./drawer-demos";
