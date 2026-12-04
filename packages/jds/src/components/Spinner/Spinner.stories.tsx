import type { Meta, StoryObj } from "@storybook/react-vite";
import { FlexColumn, FlexRow } from "@storybook-utils/layout";
import { vars } from "tokens";

import { Spinner } from "./Spinner";
import { SPINNER_SIZE_OPTIONS } from "./spinner.types";
import { sizeMap } from "../Icon/IconMap";

import { getBodyClassName } from "@/utils/typography";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `처리나 불러오기가 진행 중임을 알리는 인디케이터 컴포넌트입니다. 얼마나 걸릴지 알 수 없는 기다림 동안 화면이 멈추지 않았음을 보여 줍니다.

- 배치를 미리 알 수 있는 영역에는 Skeleton을, \`loading\` 프로퍼티가 있는 컴포넌트는 그 프로퍼티를 사용합니다.
- 선 색은 \`color\` 프로퍼티로 지정하며, 기본값은 \`semantic.object.bolder\`입니다.
- \`aria-hidden\`으로 렌더링되므로, 불러오는 내용은 \`role="status"\` 문구로 알리고 불러오는 영역에 \`aria-busy\`를 선언합니다.`,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: SPINNER_SIZE_OPTIONS,
      description: "컴포넌트 크기입니다. Icon과 동일한 크기 체계를 사용합니다.",
      table: {
        defaultValue: { summary: "md" },
      },
    },
    color: {
      control: "color",
      description: "선 색상입니다.",
      table: {
        defaultValue: { summary: "semantic.object.bolder" },
      },
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "md",
  },
};

export const AllSizes: Story = {
  render: () => (
    <FlexRow gap='24px'>
      {[...SPINNER_SIZE_OPTIONS].reverse().map(size => (
        <FlexColumn key={size} gap='8px' style={{ alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", height: sizeMap["3xl"] }}>
            <Spinner size={size} />
          </div>
          <span>{size}</span>
        </FlexColumn>
      ))}
    </FlexRow>
  ),
};

export const WithMessage: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '기다리는 대상을 알리는 문구를 함께 둘 때의 예시입니다. Spinner와 문구 사이 간격은 `semantic.spacing.12`를 사용하고, 문구는 `role="status"`로 전달합니다.',
      },
    },
  },
  render: () => (
    <div
      aria-busy='true'
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: vars.scheme.semantic.spacing["12"],
        width: "320px",
        padding: vars.scheme.semantic.spacing["48"],
      }}
    >
      <Spinner size='3xl' />
      <p
        role='status'
        className={getBodyClassName({ size: "md" })}
        style={{ margin: 0, color: vars.color.semantic.object.neutral }}
      >
        참여 신청을 제출하고 있습니다
      </p>
    </div>
  ),
};
