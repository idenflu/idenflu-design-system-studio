import { Box, Button, CodeBlock } from "@idenflu/mono-react";
import { Section } from "../../../components/Section";

export function ButtonFullWidthDemo() {
  return (
    <Section
      id="button-full-width"
      title="버튼 너비"
      description="기본 버튼은 내용에 맞는 너비를 유지합니다. fullWidth를 지정하면 같은 그리드에서 컨테이너 너비를 채웁니다."
    >
      <Box display="grid" gap={12} width="100%" maxWidth={360}>
        <Button>기본 버튼</Button>
        <Button fullWidth>전체 너비 버튼</Button>
      </Box>
      <CodeBlock
        code={`<Box display="grid" gap={12} width="100%" maxWidth={360}>
  <Button>기본 버튼</Button>
  <Button fullWidth>전체 너비 버튼</Button>
</Box>`}
        language="jsx"
        copy
      />
    </Section>
  );
}
