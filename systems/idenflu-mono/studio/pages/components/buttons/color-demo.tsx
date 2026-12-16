import { Box, Button, CodeBlock } from "@idenflu/mono-react";
import { Section } from "../../../components/Section";

export const ButtonColorDemos = () => {
  return (
    <Section
      title="색상"
      description="강조, 보조, 위험 등 상황에 맞는 색상을 적용합니다."
    >
      <Box display="flex" gap={12}>
        <Button
          variant="ghost"
          color="primary"
          onClick={() => console.log(`primary 버튼을 눌렀습니다.`)}
        >
          primary
        </Button>
        <Button
          variant="default"
          color="secondary"
          onClick={() => console.log(`secondary 버튼을 눌렀습니다.`)}
        >
          secondary
        </Button>
        <Button
          variant="outline"
          color="danger"
          onClick={() => console.log(`danger 버튼을 눌렀습니다.`)}
        >
          danger
        </Button>
      </Box>
      <CodeBlock
        code={`<Button variant="ghost" color="primary">primary</Button>
<Button variant="default" color="secondary">secondary</Button>
<Button variant="outline" color="danger">danger</Button>`}
        language="jsx"
        copy
      />
    </Section>
  );
};
