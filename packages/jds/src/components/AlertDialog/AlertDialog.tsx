import { assignInlineVars } from "@vanilla-extract/dynamic";
import { clsx } from "clsx";
import { Dialog as DialogPrimitive } from "radix-ui";
import {
  Children,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  type ReactNode,
} from "react";

import * as styles from "./alertDialog.css";
import type {
  AlertDialogActionProps,
  AlertDialogButtonLayout,
  AlertDialogCheckboxProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogRootProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
} from "./alertDialog.types";
import { BlockButton } from "../Button/BlockButton";
import { Checkbox } from "../Checkbox";

import { useVerticalOverflow } from "@/hooks/useVerticalOverflow";
import { pxToRem } from "@/utils/cssUnit";
import { getBodyClassName, getTitleClassName } from "@/utils/typography";

const AlertDialogRoot = (props: AlertDialogRootProps) => <DialogPrimitive.Root {...props} />;

AlertDialogRoot.displayName = "AlertDialog.Root";

const AlertDialogTrigger = forwardRef<HTMLButtonElement, AlertDialogTriggerProps>((props, ref) => (
  <DialogPrimitive.Trigger ref={ref} {...props} />
));

AlertDialogTrigger.displayName = "AlertDialog.Trigger";

const focusSecondaryAction = (event: Event) => {
  const secondary = (event.target as Element | null)?.querySelector<HTMLElement>(
    "[data-alert-dialog-secondary]:not(:disabled)",
  );
  if (!secondary) return;

  event.preventDefault();
  secondary.focus({ preventScroll: true });
};

const AlertDialogContent = forwardRef<HTMLDivElement, AlertDialogContentProps>(
  ({ children, closeOnInteractOutside = false, container, width }, ref) => {
    const panelStyle =
      width == null ? undefined : assignInlineVars({ [styles.panelWidth]: pxToRem(width) });

    return (
      <DialogPrimitive.Portal container={container}>
        <DialogPrimitive.Overlay className={styles.overlay} />
        <DialogPrimitive.Content
          ref={ref}
          role='alertdialog'
          className={clsx(styles.positioner, styles.panel)}
          style={panelStyle}
          onOpenAutoFocus={focusSecondaryAction}
          onInteractOutside={closeOnInteractOutside ? undefined : event => event.preventDefault()}
        >
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    );
  },
);

AlertDialogContent.displayName = "AlertDialog.Content";

const AlertDialogTitle = forwardRef<HTMLHeadingElement, AlertDialogTitleProps>(
  ({ children }, ref) => (
    <DialogPrimitive.Title asChild>
      <h2 ref={ref} className={clsx(getTitleClassName({ size: "xs" }), styles.title)}>
        {children}
      </h2>
    </DialogPrimitive.Title>
  ),
);

AlertDialogTitle.displayName = "AlertDialog.Title";

const AlertDialogDescription = forwardRef<HTMLDivElement, AlertDialogDescriptionProps>(
  ({ children }, ref) => {
    const { ref: scrollBodyRef, isOverflowing } = useVerticalOverflow<HTMLDivElement>();

    return (
      <div className={styles.scrollRegion}>
        <div
          ref={scrollBodyRef}
          className={styles.scrollBody}
          tabIndex={isOverflowing ? 0 : undefined}
          data-interaction-target
        >
          <DialogPrimitive.Description asChild>
            <div
              ref={ref}
              className={clsx(getBodyClassName({ size: "md", weight: "normal" }), styles.bodyText)}
            >
              {children}
            </div>
          </DialogPrimitive.Description>
        </div>
      </div>
    );
  },
);

AlertDialogDescription.displayName = "AlertDialog.Description";

const ButtonLayoutContext = createContext<AlertDialogButtonLayout>("horizontal");

type ActionSlot = "primary" | "secondary";

const actionOrder = {
  horizontal: ["secondary", "primary"],
  vertical: ["primary", "secondary"],
} satisfies Record<AlertDialogButtonLayout, ActionSlot[]>;

const isCheckbox = (child: ReactNode) =>
  isValidElement(child) && child.type === AlertDialogCheckbox;

const getActionSlot = (child: ReactNode): ActionSlot | null => {
  if (!isValidElement<Partial<AlertDialogActionProps>>(child)) return null;
  if (child.type !== AlertDialogAction) return null;

  return child.props.hierarchy === "secondary" ? "secondary" : "primary";
};

const sortActions = (actions: ReactNode[], buttonLayout: AlertDialogButtonLayout) => {
  const order: ActionSlot[] = actionOrder[buttonLayout];
  const rank = (child: ReactNode) => {
    const slot = getActionSlot(child);
    return slot ? order.indexOf(slot) : order.length;
  };

  return actions.sort((a, b) => rank(a) - rank(b));
};

const AlertDialogFooter = forwardRef<HTMLDivElement, AlertDialogFooterProps>(
  ({ children, buttonLayout = "horizontal" }, ref) => {
    const items = Children.toArray(children);
    const checkboxes = items.filter(isCheckbox);
    const actions = sortActions(
      items.filter(child => !isCheckbox(child)),
      buttonLayout,
    );

    return (
      <ButtonLayoutContext.Provider value={buttonLayout}>
        <div ref={ref} className={styles.footer}>
          {checkboxes}
          {actions.length > 0 && (
            <div className={styles.buttonGroup({ buttonLayout })}>{actions}</div>
          )}
        </div>
      </ButtonLayoutContext.Provider>
    );
  },
);

AlertDialogFooter.displayName = "AlertDialog.Footer";

const AlertDialogCheckbox = ({ label, checked, onCheckedChange }: AlertDialogCheckboxProps) => (
  <Checkbox label={label} checked={checked} onCheckedChange={onCheckedChange} />
);

AlertDialogCheckbox.displayName = "AlertDialog.Checkbox";

const useButtonSize = () => (useContext(ButtonLayoutContext) === "vertical" ? "lg" : "md");

const AlertDialogAction = forwardRef<HTMLButtonElement, AlertDialogActionProps>(
  ({ hierarchy = "primary", feedback, ...rest }, ref) => {
    const size = useButtonSize();

    if (feedback) {
      return <BlockButton ref={ref} {...rest} feedback={feedback} size={size} />;
    }

    const isSecondary = hierarchy === "secondary";

    return (
      <BlockButton
        ref={ref}
        {...rest}
        data-alert-dialog-secondary={isSecondary ? "" : undefined}
        hierarchy={hierarchy}
        variant={isSecondary ? "outlined" : "solid"}
        size={size}
      />
    );
  },
);

AlertDialogAction.displayName = "AlertDialog.Action";

export const AlertDialog = {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Content: AlertDialogContent,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Footer: AlertDialogFooter,
  Checkbox: AlertDialogCheckbox,
  Action: AlertDialogAction,
};
