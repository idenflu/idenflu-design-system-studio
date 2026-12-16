import * as React from "react";
import { Button, Dialog, Icon, Segmented, TextField, type IconName } from "@idenflu/mono-react";
import * as generatedIcons from "@idenflu/mono-react/icons";
import { Section } from "../../../components/Section";
import { CodeContent } from "../../../usage-example";
import spriteIcons from "../../../dist/sprite-icons.json";
import { IconDemos } from "./demos";

const iconUsage = `import { useState } from 'react';
import { Badge, Button, Icon, IconButton, TextField } from '@idenflu/mono-react';
import '@idenflu/mono-react/styles.css';

export function IconExample() {
  const [pinned, setPinned] = useState(false);
  return <>
    <Button><Icon name="save" />저장</Button>
    <Button variant="outline"><Icon name="excel" />Excel 내보내기</Button>
    <IconButton label="알림"><Icon name="bell" /></IconButton>
    <IconButton label={pinned ? '고정 해제' : '상단에 고정'}
      aria-pressed={pinned} onClick={() => setPinned(value => !value)}>
      <Icon name={pinned ? 'pin-off' : 'pin'} />
    </IconButton>
    <Button variant="outline"><Icon name="user-plus" />멤버 초대</Button>
    <Badge><Icon name="star" />소유자</Badge>
    <Badge color="success"><Icon name="shield-check" />접근 허용</Badge>
    <Badge color="danger"><Icon name="shield-off" />접근 거부</Badge>
    <Badge color="primary"><Icon name="circle-dot" />진행 중</Badge>
    <Badge color="danger" variant="fill"><Icon name="x-circle" />오류</Badge>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Icon name="columns" size={20} />
      <span>표시 열</span>
    </div>
    <Button variant="outline" aria-pressed="true"><Icon name="bookmark" />북마크됨</Button>
    <TextField label="프로젝트 검색" prefix={<Icon name="search" />} prefixDecorative />
  </>;
}`;

const componentIcons = spriteIcons.map((name) => {
  const component =
    name
      .split("-")
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join("") + "Icon";
  return {
    name,
    component,
    IconComponent: generatedIcons[component as keyof typeof generatedIcons],
  };
});
const componentIconExample = `import { Button, IconButton } from '@idenflu/mono-react';
import { SaveIcon, BellIcon, BookmarkIcon } from '@idenflu/mono-react/icons';
import '@idenflu/mono-react/styles.css';

export function IconExample() {
  return <>
    <Button><SaveIcon />저장</Button>
    <IconButton label="알림"><BellIcon /></IconButton>
    <BookmarkIcon size={20} label="저장됨" />
  </>;
}`;

const iconCategories = [
  {
    label: "탐색·화살표",
    pattern:
      /^(arrow|keyboard|chevrons|home|menu|external-link|panel|search|zoom)/,
  },
  {
    label: "파일·편집",
    pattern:
      /^(file|folder|clipboard|copy|edit|pen|save|trash|archive|attachment|upload|download|printer|undo|redo|crop|text|line-height)/,
  },
  {
    label: "사용자·보안",
    pattern: /^(user|shield|lock|unlock|key$|login|logout|hierarchy)/,
  },
  {
    label: "데이터·화면",
    pattern:
      /^(chart|table|list|grid|columns|rows|dashboard|database|server|cloud|layers|trending|activity|sort|filter|sliders|settings|tree|maximize|minimize)/,
  },
  {
    label: "소통·미디어",
    pattern:
      /^(bell|chat|message|mail|inbox|send|image|camera|video|mic|phone|smartphone|monitor|at-sign|qr-code|barcode|play|pause|heart|star|bookmark|share|link|plug|wifi|scan)/,
  },
  {
    label: "설비·물류",
    pattern:
      /^(conveyor|wrench|factory|truck|package|warehouse|gauge|thermometer|zap|power)/,
  },
];
function FoundationIcons() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("전체");
  const [size, setSize] = React.useState("24");
  const [selected, setSelected] = React.useState<string | null>(null);
  const term = query.trim().toLowerCase();
  const categoryOf = (name: string) =>
    iconCategories.find((item) => item.pattern.test(name))?.label ??
    "상태·기타";
  const visible = componentIcons.filter(
    (item) =>
      (category === "전체" || categoryOf(item.name) === category) &&
      `${item.name} ${item.component} ${categoryOf(item.name)}`
        .toLowerCase()
        .includes(term)
  );
  const chosen = componentIcons.find((item) => item.name === selected);
  return (
    <div className="studio-icon-browser">
      <div className="studio-icon-toolbar">
        <TextField
          type="search"
          label="아이콘 검색"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="이름, 컴포넌트 또는 분류 검색"
        />
        <Segmented
          label="목록 아이콘 크기"
          value={size}
          onValueChange={setSize}
          options={[14, 16, 20, 24, 32].map((value) => ({
            value: String(value),
            label: `${value}px`,
          }))}
        />
      </div>
      <div
        className="studio-icon-filters"
        role="group"
        aria-label="아이콘 분류"
      >
        {["전체", ...iconCategories.map((item) => item.label), "상태·기타"].map(
          (label) => (
            <Button
              key={label}
              size="sm"
              variant="outline"
              aria-pressed={category === label}
              onClick={() => setCategory(label)}
            >
              {label}
            </Button>
          )
        )}
      </div>
      <p className="component-helper" role="status">
        전체 {componentIcons.length}개 중 {visible.length}개 · 아이콘을 선택하면
        사용 코드를 확인할 수 있습니다.
      </p>
      <Dialog
        open={!!chosen}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        closeOnBackdrop
        aria-label="아이콘 사용 코드"
        className="studio-icon-dialog"
      >
        {chosen && (
          <div className="studio-icon-detail">
            <div className="react-studio-row">
              <Icon name={chosen.name as IconName} size={Number(size)} />
              <strong>{chosen.name}</strong>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelected(null)}
              >
                선택 닫기
              </Button>
            </div>
            <CodeContent
              key={chosen.name}
              code={`import { Icon } from '@idenflu/mono-react';\nimport { ${chosen.component} } from '@idenflu/mono-react/icons';\n\n<${chosen.component} size={${size}} />\n// name으로 사용\n<Icon name="${chosen.name}" size={${size}} />`}
            />
          </div>
        )}
      </Dialog>
      {visible.length ? (
        <ul className="react-studio-icons">
          {visible.map(({ name, component }) => (
            <li key={name}>
              <button
                type="button"
                className="studio-icon-card"
                aria-label={`${name} 사용 코드`}
                aria-pressed={selected === name}
                onClick={() => setSelected(name)}
              >
                <Icon name={name as IconName} size={Number(size)} />
                <span>{name}</span>
                <small>{component}</small>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="studio-icon-empty">
          <strong>검색 결과가 없습니다.</strong>
          <p>다른 이름이나 분류로 검색해 보세요.</p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setCategory("전체");
            }}
          >
            검색 초기화
          </Button>
        </div>
      )}
    </div>
  );
}
export function IconsPage() {
  return (
    <>
      <Section
        title="아이콘 목록"
        description="이름 또는 컴포넌트 이름으로 아이콘을 찾아보세요."
      >
        <FoundationIcons />
      </Section>
      <IconDemos />
      <Section
        title="React 사용 예시"
        description="name 기반 Icon과 개별 아이콘 컴포넌트를 사용할 수 있습니다."
      >
        <h3>Icon</h3>
        <CodeContent code={iconUsage} />
        <h3>개별 아이콘 컴포넌트</h3>
        <CodeContent code={componentIconExample} />
      </Section>
    </>
  );
}
