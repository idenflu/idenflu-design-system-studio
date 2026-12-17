import * as React from "react";
import {
  Box,
  Button,
  ButtonColor,
  ButtonVariant,
  CodeBlock,
  Grid,
  IconButton,
  type IconName,
} from "@idenflu/mono-react";
import { Section } from "../../../components/Section";
import { SaveIcon } from "@idenflu/mono-react/icons";

const variants = [
  {
    value: "default",
    label: "Default",
    description: "중립 회색 채움",
    color: "primary",
  },
  {
    value: "outline",
    label: "Outline",
    description: "투명 배경과 옅은 테두리",
    color: "danger",
  },
  {
    value: "ghost",
    label: "Ghost",
    description: "배경·테두리 없는 텍스트",
    color: "secondary",
  },
] as const satisfies readonly {
  value: ButtonVariant;
  label: string;
  description: string;
  color: ButtonColor;
}[];

export const ButtonDisabledDemos = () => {
  return (
    <Section
      id="button-disabled-states"
      title="비활성 상태"
      description="버튼 유형을 구분할 수 있도록 채움·테두리·텍스트의 형태를 유지합니다. 비활성 버튼은 클릭과 키보드 포커스에서 제외하며 hover·눌림 효과를 적용하지 않습니다."
    >
      {/* Fit columns to the document width so narrow screens stack the variants instead of squeezing their buttons. */}
      <Grid
        display="grid"
        gridTemplateColumns="repeat(auto-fit, minmax(min(100%, 256px), 1fr))"
        gap={4}
      >
        {variants.map(({ value, label, description, color }) => (
          <Box
            key={value}
            className="react-studio-example"
            role="group"
            aria-label={`${label} 버튼 상태`}
            data-button-variant={value}
            display="flex"
            flexDirection="column"
            gap={16}
            border="1px solid var(--border-subtle)"
          >
            <h3 className="react-studio-example-title">{label}</h3>
            <Box display="flex" flexWrap="wrap" alignItems="center" gap={12}>
              <Button
                variant={value}
                color={color}
                onClick={() => console.log(`${label} 버튼을 실행했습니다.`)}
              >
                {label}
              </Button>
              <Button
                variant={value}
                color={color}
                disabled
                onClick={() => console.log("비활성 버튼은 실행되지 않습니다.")}
              >
                {label}
              </Button>
              <IconButton
                variant={value}
                color={color}
                label={`${label} 아이콘 비활성`}
                disabled
                tooltip={false}
                onClick={() => console.log("비활성 버튼은 실행되지 않습니다.")}
              >
                <SaveIcon />
              </IconButton>
            </Box>
            <p className="react-studio-caption">{description}</p>
          </Box>
        ))}
      </Grid>
      <CodeBlock
        code={`<Button disabled>Default</Button>`}
        language="jsx"
        copy
      />
    </Section>
  );
};
