import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";

import { AlertDialog } from "./AlertDialog";
import type { AlertDialogButtonLayout } from "./alertDialog.types";

import type { CheckedState } from "@/components";
import { BlockButton } from "@/components";

const SAMPLE_TITLE = "얼럿 다이얼로그 타이틀";
const SAMPLE_DESCRIPTION = "간결하게 안내하는 내용을 작성합니다. 피드백 메시지 원칙을 참조하세요.";
const SAMPLE_BUTTON = "레이블";

interface StoryArgs {
  closeOnInteractOutside: boolean;
  closeOnEscapeKeyDown: boolean;
  buttonLayout: AlertDialogButtonLayout;
  width?: number;
}

const meta: Meta<StoryArgs> = {
  title: "Components/AlertDialog",
  parameters: {
    layout: "centered",
  },
  argTypes: {
    closeOnInteractOutside: {
      control: "boolean",
      description:
        "`AlertDialog.Content`의 prop입니다. `true`로 설정하면 다이얼로그 바깥을 클릭하거나 바깥으로 포커스를 이동했을 때 다이얼로그가 닫힙니다. Esc 키 동작에는 영향을 주지 않습니다.",
      table: { defaultValue: { summary: "false" } },
    },
    closeOnEscapeKeyDown: {
      control: "boolean",
      description:
        "`AlertDialog.Content`의 prop입니다. `false`로 설정하면 Esc 키를 눌러도 다이얼로그가 닫히지 않습니다.",
      table: { defaultValue: { summary: "true" } },
    },
    buttonLayout: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
      description:
        "`AlertDialog.Footer`의 prop입니다. horizontal은 버튼을 가로로 나란히 배치하고, vertical은 버튼을 세로로 쌓아 너비를 가득 채웁니다.",
      table: { defaultValue: { summary: "horizontal" } },
    },
  },
  args: {
    closeOnInteractOutside: false,
    closeOnEscapeKeyDown: true,
    buttonLayout: "horizontal",
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

interface SampleProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnInteractOutside?: boolean;
  closeOnEscapeKeyDown?: boolean;
  buttonLayout?: AlertDialogButtonLayout;
  width?: number;
  description?: string;
  withSecondary?: boolean;
}

const Sample = ({
  open,
  onOpenChange,
  closeOnInteractOutside,
  closeOnEscapeKeyDown,
  buttonLayout,
  width,
  description = SAMPLE_DESCRIPTION,
  withSecondary = false,
}: SampleProps) => (
  <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
    <AlertDialog.Content
      closeOnInteractOutside={closeOnInteractOutside}
      closeOnEscapeKeyDown={closeOnEscapeKeyDown}
      width={width}
    >
      <AlertDialog.Title>{SAMPLE_TITLE}</AlertDialog.Title>
      <AlertDialog.Description>{description}</AlertDialog.Description>
      <AlertDialog.Footer buttonLayout={buttonLayout}>
        {withSecondary && (
          <AlertDialog.Action hierarchy='secondary' onClick={() => onOpenChange?.(false)}>
            {SAMPLE_BUTTON}
          </AlertDialog.Action>
        )}
        <AlertDialog.Action onClick={() => onOpenChange?.(false)}>
          {SAMPLE_BUTTON}
        </AlertDialog.Action>
      </AlertDialog.Footer>
    </AlertDialog.Content>
  </AlertDialog.Root>
);

export const Default: Story = {
  render: args => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <BlockButton onClick={() => setIsOpen(true)}>얼럿 다이얼로그 열기</BlockButton>
        <Sample {...args} withSecondary open={isOpen} onOpenChange={setIsOpen} />
      </>
    );
  },
  tags: ["skip-vrt"],
  parameters: {
    docs: {
      description: {
        story:
          "Action을 클릭해도 다이얼로그는 닫히지 않습니다. 닫으려면 `onClick`에서 `open`을 `false`로 변경해야 합니다. 다이얼로그가 열리면 secondary Action에 포커스가 이동합니다.",
      },
      source: {
        code: `const [open, setOpen] = useState(false);

<AlertDialog.Root open={open} onOpenChange={setOpen}>
  <AlertDialog.Trigger asChild>
    <BlockButton>열기</BlockButton>
  </AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Title>얼럿 다이얼로그 타이틀</AlertDialog.Title>
    <AlertDialog.Description>간결하게 안내하는 내용을 작성합니다.</AlertDialog.Description>
    <AlertDialog.Footer>
      <AlertDialog.Action hierarchy="secondary" onClick={() => setOpen(false)}>
        레이블
      </AlertDialog.Action>
      <AlertDialog.Action onClick={() => setOpen(false)}>레이블</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>`,
      },
    },
  },
};

export const PanelWidth: Story = {
  render: args => <Sample {...args} open />,
  tags: ["!autodocs", "vrt-viewport", "vrt-mobile"],
  parameters: {
    layout: "fullscreen",
    chromatic: { viewports: [400, 1200] },
    docs: {
      description: {
        story:
          "`width`를 지정하지 않으면 내용에 따라 400~560px 사이에서 너비가 결정됩니다. 화면이 좁으면 좌우 16px의 여백을 유지하며 줄어들고, 280px 아래로는 줄어들지 않습니다.",
      },
    },
  },
};

export const PanelWidthFixed: Story = {
  args: { width: 720 },
  render: args => <Sample {...args} open />,
  tags: ["!autodocs", "vrt-viewport", "vrt-mobile"],
  parameters: {
    layout: "fullscreen",
    chromatic: { viewports: [400, 1200] },
    docs: {
      description: {
        story:
          "`width`를 지정하면 내용과 관계없이 해당 너비로 고정됩니다. 화면이 좁으면 좌우 16px의 여백을 유지하며 줄어들고, 280px 아래로는 줄어들지 않습니다.",
      },
    },
  },
};

export const ScrollableBody: Story = {
  render: args => (
    <Sample
      {...args}
      open
      withSecondary
      description={Array.from({ length: 12 }, () => SAMPLE_DESCRIPTION).join(" ")}
    />
  ),
  tags: ["!autodocs", "vrt-viewport"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "본문이 길면 본문 영역만 스크롤되고 제목과 버튼은 고정됩니다.",
      },
    },
  },
};

const rowStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "flex-start",
  gap: 32,
};

const caseStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 16,
};

const captionStyle: CSSProperties = {
  fontSize: 11,
  lineHeight: 1.4,
  color: "#8a8a8a",
  background: "#efefef",
  padding: "3px 8px",
  borderRadius: 3,
  whiteSpace: "nowrap",
};

const MATRIX_PANEL_WIDTH = 360;
const PANEL_VIEWPORT_GUTTER = 32;

const cellStyle: CSSProperties = {
  position: "relative",
  display: "flex",
  justifyContent: "center",
  width: MATRIX_PANEL_WIDTH + PANEL_VIEWPORT_GUTTER,
};

const MATRIX_CELL_CLASS = "alert-dialog-variant-cell";
const MATRIX_STYLE = `
.${MATRIX_CELL_CLASS} > *:not([role="alertdialog"]) { display: none; }
.${MATRIX_CELL_CLASS} [role="alertdialog"] { position: static; transform: none; animation: none; }
.${MATRIX_CELL_CLASS} :where(button, label)::before, .${MATRIX_CELL_CLASS} :where(button, label)::after { box-shadow: none !important; }
`;

interface MatrixCaseProps {
  label: string;
  children: (container: HTMLElement) => ReactNode;
}

const MatrixCase = ({ label, children }: MatrixCaseProps) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div style={caseStyle}>
      <span style={captionStyle}>{label}</span>
      <div ref={setContainer} className={MATRIX_CELL_CLASS} style={cellStyle}>
        {container && children(container)}
      </div>
    </div>
  );
};

interface MatrixDialogProps {
  container: HTMLElement;
  buttonLayout?: AlertDialogButtonLayout;
  children: ReactNode;
}

const MatrixDialog = ({ container, buttonLayout, children }: MatrixDialogProps) => (
  <AlertDialog.Root open modal={false}>
    <AlertDialog.Content container={container} width={MATRIX_PANEL_WIDTH}>
      <AlertDialog.Title>{SAMPLE_TITLE}</AlertDialog.Title>
      <AlertDialog.Description>{SAMPLE_DESCRIPTION}</AlertDialog.Description>
      <AlertDialog.Footer buttonLayout={buttonLayout}>{children}</AlertDialog.Footer>
    </AlertDialog.Content>
  </AlertDialog.Root>
);

const CheckboxDialog = ({ container }: { container: HTMLElement }) => {
  const [checked, setChecked] = useState<CheckedState>(false);

  return (
    <MatrixDialog container={container}>
      <AlertDialog.Checkbox label={SAMPLE_BUTTON} checked={checked} onCheckedChange={setChecked} />
      <AlertDialog.Action>{SAMPLE_BUTTON}</AlertDialog.Action>
    </MatrixDialog>
  );
};

const Matrix = ({ children }: { children: ReactNode }) => (
  <>
    <style>{MATRIX_STYLE}</style>
    <div style={rowStyle}>{children}</div>
  </>
);

export const WithCheckbox: Story = {
  render: () => (
    <Matrix>
      <MatrixCase label='Checkbox 없음'>
        {container => (
          <MatrixDialog container={container}>
            <AlertDialog.Action>{SAMPLE_BUTTON}</AlertDialog.Action>
          </MatrixDialog>
        )}
      </MatrixCase>
      <MatrixCase label='Checkbox 있음'>
        {container => <CheckboxDialog container={container} />}
      </MatrixCase>
    </Matrix>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "`AlertDialog.Checkbox`는 항상 버튼 위에 표시됩니다.",
      },
      source: {
        code: `const [checked, setChecked] = useState<CheckedState>(false);

<AlertDialog.Footer>
  <AlertDialog.Checkbox label="레이블" checked={checked} onCheckedChange={setChecked} />
  <AlertDialog.Action>레이블</AlertDialog.Action>
</AlertDialog.Footer>`,
      },
    },
  },
};

export const WithSecondaryAction: Story = {
  render: () => (
    <Matrix>
      <MatrixCase label='secondary 없음'>
        {container => (
          <MatrixDialog container={container}>
            <AlertDialog.Action>{SAMPLE_BUTTON}</AlertDialog.Action>
          </MatrixDialog>
        )}
      </MatrixCase>
      <MatrixCase label='secondary 있음'>
        {container => (
          <MatrixDialog container={container}>
            <AlertDialog.Action hierarchy='secondary'>{SAMPLE_BUTTON}</AlertDialog.Action>
            <AlertDialog.Action>{SAMPLE_BUTTON}</AlertDialog.Action>
          </MatrixDialog>
        )}
      </MatrixCase>
    </Matrix>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "secondary Action은 작성 순서와 관계없이 horizontal에서는 primary 왼쪽에, vertical에서는 primary 아래에 표시됩니다.",
      },
      source: {
        code: `<AlertDialog.Footer>
  <AlertDialog.Action hierarchy="secondary">레이블</AlertDialog.Action>
  <AlertDialog.Action>레이블</AlertDialog.Action>
</AlertDialog.Footer>`,
      },
    },
  },
};

export const ButtonLayout: Story = {
  render: () => (
    <Matrix>
      {(["horizontal", "vertical"] as const).map(buttonLayout => (
        <MatrixCase key={buttonLayout} label={`buttonLayout=${buttonLayout}`}>
          {container => (
            <MatrixDialog container={container} buttonLayout={buttonLayout}>
              <AlertDialog.Action hierarchy='secondary'>{SAMPLE_BUTTON}</AlertDialog.Action>
              <AlertDialog.Action>{SAMPLE_BUTTON}</AlertDialog.Action>
            </MatrixDialog>
          )}
        </MatrixCase>
      ))}
    </Matrix>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "horizontal은 버튼을 오른쪽에 나란히 배치하고 primary를 가장 오른쪽에 둡니다. vertical은 버튼을 세로로 쌓고 primary를 가장 위에 둡니다.",
      },
      source: {
        code: `<AlertDialog.Footer buttonLayout="vertical">
  <AlertDialog.Action hierarchy="secondary">레이블</AlertDialog.Action>
  <AlertDialog.Action>레이블</AlertDialog.Action>
</AlertDialog.Footer>`,
      },
    },
  },
};

export const Feedback: Story = {
  render: () => (
    <Matrix>
      <MatrixCase label='feedback=destructive'>
        {container => (
          <MatrixDialog container={container}>
            <AlertDialog.Action hierarchy='secondary'>{SAMPLE_BUTTON}</AlertDialog.Action>
            <AlertDialog.Action feedback='destructive'>{SAMPLE_BUTTON}</AlertDialog.Action>
          </MatrixDialog>
        )}
      </MatrixCase>
    </Matrix>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "되돌릴 수 없는 작업에는 `feedback='destructive'`를 사용합니다.",
      },
      source: {
        code: `<AlertDialog.Footer>
  <AlertDialog.Action hierarchy="secondary">레이블</AlertDialog.Action>
  <AlertDialog.Action feedback="destructive">레이블</AlertDialog.Action>
</AlertDialog.Footer>`,
      },
    },
  },
};

export const Loading: Story = {
  render: () => (
    <Matrix>
      <MatrixCase label='primary loading'>
        {container => (
          <MatrixDialog container={container}>
            <AlertDialog.Action hierarchy='secondary'>{SAMPLE_BUTTON}</AlertDialog.Action>
            <AlertDialog.Action loading>{SAMPLE_BUTTON}</AlertDialog.Action>
          </MatrixDialog>
        )}
      </MatrixCase>
      <MatrixCase label='destructive loading'>
        {container => (
          <MatrixDialog container={container}>
            <AlertDialog.Action hierarchy='secondary'>{SAMPLE_BUTTON}</AlertDialog.Action>
            <AlertDialog.Action feedback='destructive' loading>
              {SAMPLE_BUTTON}
            </AlertDialog.Action>
          </MatrixDialog>
        )}
      </MatrixCase>
    </Matrix>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "`loading`을 지정하면 버튼 너비를 유지한 채 스피너를 표시하고 클릭을 막습니다. 다이얼로그를 닫는 시점은 `open`으로 직접 제어합니다.",
      },
      source: {
        code: `<AlertDialog.Footer>
  <AlertDialog.Action hierarchy="secondary">레이블</AlertDialog.Action>
  <AlertDialog.Action loading>레이블</AlertDialog.Action>
</AlertDialog.Footer>`,
      },
    },
  },
};
