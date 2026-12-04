import type { Meta, StoryObj } from "@storybook/react-vite";

import { File } from "./File";

const meta: Meta<typeof File> = {
  title: "Components/File",
  component: File,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    fileName: {
      control: "text",
      description: "파일 이름",
    },
    fileSize: {
      control: "number",
      description: "파일 크기 (바이트)",
    },
    removable: {
      control: "boolean",
      description: "닫기 버튼 표시 여부",
    },
    readonly: {
      control: "boolean",
      description: "읽기 전용 여부",
    },
    loading: {
      control: "boolean",
      description: "파일을 내려받거나 여는 요청을 처리하는 중인지 여부",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 여부",
    },
  },
};

export default meta;

interface FileStoryArgs {
  fileName: string;
  fileSize: number;
  readonly?: boolean;
  loading?: boolean;
  disabled?: boolean;
  removable?: boolean;
}

type Story = StoryObj<FileStoryArgs>;

const renderFile = (args: FileStoryArgs) => (
  <div style={{ width: "280px" }}>
    <File
      fileName={args.fileName}
      fileSize={args.fileSize}
      loading={args.loading}
      disabled={args.disabled}
      onClick={() => {
        if (args.readonly) return;
        alert("file clicked");
      }}
      {...(args.removable && !args.readonly
        ? {
            readonly: false,
            removable: true,
            onRemove: () => alert("icon clicked"),
          }
        : { readonly: args.readonly, disabled: args.disabled, removable: false })}
    />
  </div>
);

export const Default: Story = {
  args: {
    fileName: "파일명.pdf",
    fileSize: 2.6 * 1024 * 1024,
    readonly: false,
    disabled: false,
    removable: false,
  },
  render: renderFile,
};

export const Removable: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "파일을 사용자가 직접 삭제할 수 있도록 해야 하는 경우에는 removable 속성을 사용합니다.",
      },
    },
  },
  args: {
    fileName: "파일명.pdf",
    fileSize: 2.6 * 1024 * 1024,
    readonly: false,
    disabled: false,
    removable: true,
  },
  render: renderFile,
};

export const Readonly: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "readonly는 파일의 정보를 읽을 수는 있지만 다운로드나 삭제 같은 조작이 제한되는 상태를 나타냅니다. 클릭 이벤트를 차단하지 않으므로, 조작 제한이 필요하다면 소비자 측 onClick 핸들러에서 readonly 여부를 확인해 처리합니다.",
      },
    },
  },
  args: {
    fileName: "파일명.pdf",
    fileSize: 2.6 * 1024 * 1024,
    readonly: true,
    disabled: false,
    removable: false,
  },
  render: renderFile,
};

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story: "disabled는 파일 항목이 비활성화되어 접근하거나 조작할 수 없는 상태인지 나타냅니다.",
      },
    },
  },
  args: {
    fileName: "파일명.pdf",
    fileSize: 2.6 * 1024 * 1024,
    readonly: false,
    disabled: true,
    removable: false,
  },
  render: renderFile,
};

export const DisabledRemovable: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "파일 다운로드는 불가능하지만 삭제할 수 있는 상황에서만 사용합니다. 이 상황이 보편적이지는 않기 때문에, 꼭 필요한 플로우인지 고려해야 합니다.",
      },
    },
  },
  args: {
    fileName: "파일명.pdf",
    fileSize: 2.6 * 1024 * 1024,
    readonly: false,
    disabled: true,
    removable: true,
  },
  render: renderFile,
};

export const Loading: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "파일을 내려받거나 여는 요청을 처리하는 동안 loading을 사용합니다. 파일명과 크기는 그대로 두고 접두 Icon 자리에 Spinner를 표시하며, 처리 중에는 클릭이 동작하지 않습니다. readonly, disabled와는 함께 사용하지 않습니다.",
      },
    },
  },
  args: {
    fileName: "파일명.pdf",
    fileSize: 2.6 * 1024 * 1024,
    loading: true,
    removable: true,
  },
  render: renderFile,
};
