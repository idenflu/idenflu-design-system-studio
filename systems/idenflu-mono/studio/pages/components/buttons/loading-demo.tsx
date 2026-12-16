import { useState } from "react";
import { Section } from "../../../components/Section";
import { Button, CodeBlock } from "@idenflu/mono-react";

export const ButtonLoadingDemos = () => {
  const [loading, setLoading] = useState(false);
  return (
    <Section
      title="처리 중 상태"
      description="저장 동작을 실행하면 완료될 때까지 중복 클릭을 막고 진행 상태를 표시합니다."
    >
      <Button
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => {
            setLoading(false);
          }, 1000);
        }}
      >
        저장하기
      </Button>
      <CodeBlock
        code={`<Button loading={loading}
    저장하기
</Button>`}
        language="jsx"
        copy
      />
    </Section>
  );
};
