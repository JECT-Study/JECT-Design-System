import type { Meta, StoryObj } from "@storybook/react-vite";

import { Accordion } from "./Accordion";
import type { AccordionRootProps } from "./accordion.types";
import type { IconName } from "../Icon";

type AccordionStoryArgs = AccordionRootProps & {
  withPrefixIcon?: IconName;
  collapsible?: boolean;
};

const meta = {
  title: "Components/Accordion",
  component: Accordion.Root,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `Accordion 컴포넌트는 Radix UI를 기반으로 만들어진 접고 펼칠 수 있는 컨텐츠 영역입니다.

**주요 기능:**
- Single 모드: 한 번에 하나의 아이템만 열 수 있습니다
- Multiple 모드: 여러 아이템을 동시에 열 수 있습니다
- Collapsible: Single 모드에서 열린 아이템을 다시 닫을 수 있습니다
- 키보드 네비게이션 지원
- WAI-ARIA 디자인 패턴 준수`,
      },
    },
  },
  argTypes: {
    type: {
      control: "radio",
      description: "아이템을 동시에 열 수 있는지, 없는지",
      options: ["single", "multiple"],
      table: {
        defaultValue: { summary: "false" },
      },
    },
    isStretched: {
      control: "boolean",
      description:
        "true이면 좌우 여백 없이 내용을 양 끝에 맞추고 hover 영역을 좌우로 16px 넓혀 그립니다. false이면 좌우 16px 여백 안에 내용을 둡니다.",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    defaultValue: {
      control: "text",
      description:
        "처음에 펼쳐져 있을 아이템의 value. single 모드는 문자열 하나, multiple 모드는 문자열 배열",
    },
    collapsible: {
      control: "boolean",
      description: "열려 있는 아이템을 다시 클릭했을 때 닫을 수 있는지를 결정",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    withPrefixIcon: {
      control: "text",
      description: "아이콘",
    },
    size: {
      control: "radio",
      description: "아코디언 사이즈",
      table: {
        defaultValue: { summary: "md" },
      },
    },
  },
  args: {
    type: "multiple",
    isStretched: false,
    collapsible: true,
    withPrefixIcon: "vector-square",
    size: "md",
  },
} satisfies Meta<AccordionStoryArgs>;

export default meta;

type Story = StoryObj<AccordionStoryArgs>;

export const Default: Story = {
  render: (args: AccordionStoryArgs) => (
    <div style={{ width: "500px" }}>
      <Accordion.Root
        type={args.type}
        isStretched={args.isStretched}
        size={args.size}
        collapsible={args.collapsible}
      >
        <Accordion.Item value='item-1'>
          <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-2'>
          <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-3'>
          <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
};

const SIZES = ["lg", "md", "sm"] as const;

export const Sizes: Story = {
  name: "Size",
  parameters: {
    docs: {
      description: {
        story: `\`size\`에 따라 아이템 여백, 제목 글자, 아이콘 크기, 제목과 본문 사이 간격이 함께 바뀝니다.`,
      },
    },
  },
  render: (args: AccordionStoryArgs) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "40px", width: "500px" }}>
      {SIZES.map(size => (
        <Accordion.Root
          key={size}
          isStretched={args.isStretched}
          size={size}
          defaultValue='item-1'
          type='single'
          collapsible
        >
          <Accordion.Item value='item-1'>
            <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>
              {size} 타이틀
            </Accordion.Trigger>
            <Accordion.Content>
              아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      ))}
    </div>
  ),
};

const STRETCHED_OPTIONS = [true, false] as const;

export const Stretched: Story = {
  parameters: {
    docs: {
      description: {
        story: `\`isStretched\`가 true이면 내용이 컨테이너 양 끝에 맞춰지고, hover와 focus 영역은 좌우로 16px 바깥까지 그려집니다. false이면 컨테이너 안쪽 좌우 16px 여백 안에 내용을 둡니다. 아이템에 마우스를 올려 영역 차이를 확인할 수 있습니다.`,
      },
    },
  },
  render: (args: AccordionStoryArgs) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "40px", width: "500px" }}>
      {STRETCHED_OPTIONS.map(isStretched => (
        <Accordion.Root
          key={String(isStretched)}
          isStretched={isStretched}
          size={args.size}
          defaultValue='item-1'
          type='single'
          collapsible
        >
          <Accordion.Item value='item-1'>
            <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>
              isStretched={String(isStretched)}
            </Accordion.Trigger>
            <Accordion.Content>
              아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value='item-2'>
            <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
            <Accordion.Content>
              아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      ))}
    </div>
  ),
};

export const Single: Story = {
  name: "Single 모드",
  parameters: {
    docs: {
      description: {
        story: `Single 모드에서는 한 번에 하나의 아이템만 열 수 있습니다. \`collapsible\` prop을 추가하면 열린 아이템을 다시 클릭하여 닫을 수 있습니다.`,
      },
    },
  },
  render: (args: AccordionStoryArgs) => (
    <div style={{ width: "500px" }}>
      <Accordion.Root isStretched={args.isStretched} type='single' size={args.size}>
        <Accordion.Item value='item-1'>
          <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-2'>
          <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-3'>
          <Accordion.Trigger withPrefixIcon={args.withPrefixIcon}>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
};

export const Multiple: Story = {
  name: "Multiple 모드",
  parameters: {
    docs: {
      description: {
        story: `Multiple 모드에서는 여러 아이템을 동시에 열 수 있습니다. \`defaultValue\`에 배열을 전달하여 초기에 열려있을 아이템들을 지정할 수 있습니다.`,
      },
    },
  },
  render: (args: AccordionStoryArgs) => (
    <div style={{ width: "500px" }}>
      <Accordion.Root isStretched={args.isStretched} type='multiple' size={args.size}>
        <Accordion.Item value='item-1'>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-2'>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-3'>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
};

export const WithDefaultValue: Story = {
  name: "with Default Value",
  parameters: {
    docs: {
      description: {
        story: `\`defaultValue\`에 아이템의 \`value\`를 지정하면 그 아이템이 펼쳐진 상태로 시작합니다. 지정하지 않으면 모든 아이템이 닫힌 상태로 시작합니다.`,
      },
    },
  },
  render: (args: AccordionStoryArgs) => (
    <div style={{ width: "500px" }}>
      <Accordion.Root
        isStretched={args.isStretched}
        size={args.size}
        defaultValue='item-1'
        type='single'
        collapsible
      >
        <Accordion.Item value='item-1'>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-2'>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-3'>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
};

export const DisabledItems: Story = {
  name: "Disabled",
  parameters: {
    docs: {
      description: {
        story: `Accordion.Item에 \`disabled\` prop을 사용하여 특정 아이템을 비활성화할 수 있습니다.`,
      },
    },
  },
  render: (args: AccordionStoryArgs) => (
    <div style={{ width: "500px" }}>
      <Accordion.Root
        isStretched={args.isStretched}
        size={args.size}
        defaultValue='item-1'
        type='single'
        collapsible
      >
        <Accordion.Item value='item-1' disabled>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-2' disabled>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value='item-3' disabled>
          <Accordion.Trigger withPrefixIcon='square-dashed'>타이틀</Accordion.Trigger>
          <Accordion.Content>
            아코디언 콘텐츠 내용은 타이틀에 대한 상세 내용 및 설명을 포함합니다.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
};
