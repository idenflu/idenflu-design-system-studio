import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "../../packages/idenflu-mono-react/src/components/spinner/Spinner";
import spinnerStyles from "../../packages/idenflu-mono-react/src/components/spinner/spinner.css?inline";
import normalize from "../../packages/idenflu-mono-react/src/styles/normalize.css?inline";
import colors from "../../packages/idenflu-mono-react/src/styles/colors.css?inline";
import space from "../../packages/idenflu-mono-react/src/styles/space.css?inline";

const styles = [normalize, colors, space, spinnerStyles].join("\n");
const previewStyle = {
  "--divider": "var(--border-subtle)",
  "--inverse-text": "var(--text-inverse)",
  "--space-1": "var(--space-01)",
  "--motion-spinner": "1200ms",
  display: "grid",
  placeItems: "center",
  padding: "var(--space-05)",
} as CSSProperties;

const meta = {
  title: "Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
    controls: { include: ["variant", "size", "color"] },
  },
  args: {
    variant: "ring",
    size: "md",
    color: "primary",
  },
  argTypes: {
    variant: { control: "select", options: ["ring", "dual", "dots", "bars"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    color: { control: "select", options: ["primary", "neutral", "inverse"] },
  },
} satisfies Meta<typeof Spinner>;

export default meta;

export const Next: StoryObj<typeof meta> = {
  name: "신규 구현",
  render: (args) => (
    <div
      style={{
        ...previewStyle,
        background: args.color === "inverse" ? "var(--canvas-inverse)" : "var(--canvas)",
      }}
    >
      <style>{styles}</style>
      <Spinner {...args} />
    </div>
  ),
};
