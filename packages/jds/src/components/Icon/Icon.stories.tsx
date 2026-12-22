import type { Meta, StoryObj } from "@storybook/react-vite";
import { FlexColumn, FlexRow } from "@storybook-utils/layout";

import { Icon } from "./Icon";
import { type IconSize, sizeMap } from "./IconMap";

const meta = {
  title: "Components/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "focus",
    size: "5xl",
  },
};

export const AllSizes: Story = {
  args: {
    name: "focus",
  },
  render: args => (
    <FlexRow gap='24px'>
      {(Object.keys(sizeMap) as IconSize[]).map(size => (
        <FlexColumn key={size} gap='8px' style={{ alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", height: sizeMap["5xl"] }}>
            <Icon {...args} size={size} />
          </div>
          <span>{size}</span>
        </FlexColumn>
      ))}
    </FlexRow>
  ),
};

export const WithCustomColor: Story = {
  args: {
    name: "heart",
    size: "3xl",
    style: { color: "#ff0000" },
  },
};

export const InheritColor: Story = {
  args: {
    name: "check",
    size: "2xl",
  },
  render: args => (
    <div style={{ color: "#00ff00" }}>
      <Icon {...args} />
    </div>
  ),
};
