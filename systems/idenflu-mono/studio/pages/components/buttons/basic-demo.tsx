import {
  Box,
  Button,
  CodeBlock,
  type ButtonVariant,
} from "@idenflu/mono-react";
import { Section } from "../../../components/Section";

export const ButtonBasicDemos = () => {
  return (
    <Section
      id="button-usage"
      title="기본 버튼"
      description="동작의 강도에 따라 스타일을 선택합니다."
    >
      <Box display="flex" gap={12}>
        {(["default", "outline", "ghost"] as ButtonVariant[]).map((variant) => (
          <Button
            key={variant}
            variant={variant}
            onClick={() => console.log(`${variant} 버튼을 눌렀습니다.`)}
          >
            {variant}
          </Button>
        ))}
      </Box>
      <CodeBlock
        code={`<Button variant="default">default</Button>
<Button variant="outline">outline</Button>
<Button variant="ghost">ghost</Button>`}
        language="jsx"
        copy
      />
    </Section>
  );
};
