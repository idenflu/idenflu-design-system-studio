import { Section } from "../../../components/Section";
import { Box, Button, CodeBlock } from "@idenflu/mono-react";
import {
  PlusIcon,
  DownloadIcon,
  CopyIcon,
  SettingsIcon,
  TrashIcon,
} from "@idenflu/mono-react/icons";

export const ButtonIconsDemos = () => {
  return (
    <Section
      title="아이콘과 버튼"
      description="아이콘은 문구의 의미를 보조하며, 아이콘만 사용할 때도 접근 가능한 이름을 제공합니다."
    >
      <Box display="flex" gap={12}>
        <Button onClick={() => console.log("새로 만들기를 선택했습니다.")}>
          <PlusIcon />
          새로 만들기
        </Button>
        <Button
          variant="outline"
          onClick={() => console.log("다운로드를 선택했습니다.")}
        >
          <DownloadIcon />
          다운로드
        </Button>
      </Box>
      <Box display="flex" gap={12}>
        <Button
          iconOnly
          aria-label="추가"
          onClick={() => console.log("추가를 선택했습니다.")}
        >
          <PlusIcon />
        </Button>
        <Button
          variant="outline"
          iconOnly
          aria-label="다운로드"
          onClick={() => console.log("다운로드를 선택했습니다.")}
        >
          <DownloadIcon />
        </Button>
        <Button
          color="secondary"
          iconOnly
          aria-label="복사"
          onClick={() => console.log("복사를 선택했습니다.")}
        >
          <CopyIcon />
        </Button>
        <Button
          variant="ghost"
          iconOnly
          aria-label="설정 열기"
          onClick={() => console.log("설정을 선택했습니다.")}
        >
          <SettingsIcon />
        </Button>
        <Button
          color="danger"
          iconOnly
          aria-label="삭제"
          onClick={() => console.log("삭제를 선택했습니다.")}
        >
          <TrashIcon />
        </Button>
      </Box>
      <CodeBlock
        code={`<Button>
    <PlusIcon />
    새로 만들기
</Button>
<Button iconOnly>
    <PlusIcon />
</Button>`}
        language="jsx"
        copy
      />
    </Section>
  );
};
