import { Box, Button, CodeBlock, type ButtonSize } from "@idenflu/mono-react";
import { Section } from "../../../components/Section";
import { PlusIcon } from "@idenflu/mono-react/icons";

const sizes = ["sm", "md", "lg"] as ButtonSize[];

export const ButtonSizeDemos = () => {
  return (
    <Section
      title="사이즈"
      description="같은 화면의 버튼과 입력 컨트롤에는 일관된 크기를 사용합니다."
    >
      <Box display="flex" gap={12} alignItems="center">
        {sizes.map((size) => (
          <Button
            size={size}
            key={size}
            onClick={() =>
              console.log(`${size.toUpperCase()} 버튼을 눌렀습니다.`)
            }
          >
            <PlusIcon />
            {size.toUpperCase()} 버튼
          </Button>
        ))}
      </Box>
      <CodeBlock
        code={`<Button size="sm">SM</Button>
<Button size="md">MD</Button>
<Button size="lg">LG</Button>`}
        language="jsx"
        copy
      />
    </Section>
  );
};
