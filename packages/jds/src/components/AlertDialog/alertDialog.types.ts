import type { Dialog } from "radix-ui";
import type { ReactNode } from "react";
import type { RenderableNode } from "types";

import type {
  BaseBlockButtonProps,
  BlockButtonNativeProps,
} from "../Button/BlockButton/blockButton.types";
import type { CheckedState } from "../Checkbox";

export type AlertDialogButtonLayout = "horizontal" | "vertical";

export type AlertDialogRootProps = Dialog.DialogProps;

export type AlertDialogTriggerProps = Dialog.DialogTriggerProps;

/** 위치와 애니메이션은 컴포넌트에서 결정하므로 `className`과 `style`을 받지 않는다. */
export interface AlertDialogContentProps {
  children: ReactNode;
  /** `true`로 설정하면 바깥을 클릭하거나 바깥으로 포커스를 이동했을 때 닫힌다. Esc 키 동작에는 영향을 주지 않는다. */
  closeOnInteractOutside?: boolean;
  /** `false`로 설정하면 Esc 키를 눌러도 닫히지 않는다. */
  closeOnEscapeKeyDown?: boolean;
  container?: HTMLElement | null;
  /** 너비를 px 단위로 고정한다. 지정하지 않으면 내용에 따라 400~560px 사이에서 너비가 결정된다. 화면이 좁으면 280px까지 줄어든다. */
  width?: number;
}

export interface AlertDialogTitleProps {
  children: string;
}

export interface AlertDialogDescriptionProps {
  children: ReactNode;
}

/**
 * 직계 자식인 `Checkbox`와 `Action`을 `buttonLayout`에 따라 위계 순서대로 정렬한다.
 * 다른 요소로 감싼 자식은 정렬 대상에서 제외되어 맨 뒤에 표시된다.
 */
export interface AlertDialogFooterProps {
  children: ReactNode;
  buttonLayout?: AlertDialogButtonLayout;
}

export interface AlertDialogCheckboxProps {
  label: RenderableNode;
  checked: CheckedState;
  onCheckedChange: (checked: CheckedState) => void;
}

export type AlertDialogActionHierarchy = "primary" | "secondary";

export interface AlertDialogActionBaseProps
  extends
    Omit<BaseBlockButtonProps, "size" | "prefixIcon" | "suffixIcon" | "className" | "style">,
    Omit<BlockButtonNativeProps, "asChild"> {}

export interface AlertDialogActionHierarchyProps {
  hierarchy?: AlertDialogActionHierarchy;
  feedback?: never;
}

/** `feedback`을 지정하면 primary Action과 같은 위치에 표시된다. */
export interface AlertDialogActionFeedbackProps {
  feedback: "destructive";
  hierarchy?: never;
}

/** 클릭해도 다이얼로그는 닫히지 않는다. 닫으려면 `onClick`에서 `open`을 `false`로 변경해야 한다. */
export type AlertDialogActionProps = AlertDialogActionBaseProps &
  (AlertDialogActionHierarchyProps | AlertDialogActionFeedbackProps);
