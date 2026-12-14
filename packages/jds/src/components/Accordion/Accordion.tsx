import { clsx } from "clsx";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { forwardRef } from "react";

import { AccordionProvider, useAccordionContext } from "./accordion.context";
import * as styles from "./accordion.css";
import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionRootProps,
  AccordionSize,
  AccordionTriggerProps,
} from "./accordion.types";
import { Icon } from "../Icon";
import type { IconSize } from "../Icon/icon.types";

import type { BodySize } from "@/utils/typography";
import { getBodyClassName, getLabelClassName, getTitleClassName } from "@/utils/typography";

/**
 * Accordion.Root
 * - Radix UI Accordion의 루트 컨테이너입니다.
 * - Context를 통해 내부 컴포넌트들에게 size와 isStretched 상태를 공유합니다.
 */
export const AccordionRoot = forwardRef<HTMLDivElement, AccordionRootProps>(
  ({ children, isStretched = true, size = "md", ...restProps }, ref) => {
    return (
      <AccordionProvider value={{ isStretched, size }}>
        <AccordionPrimitive.Root ref={ref} {...restProps}>
          <div className={styles.root}>{children}</div>
        </AccordionPrimitive.Root>
      </AccordionProvider>
    );
  },
);

AccordionRoot.displayName = "Accordion.Root";

/**
 * Accordion.Item
 * - 개별 아코디언 항목을 감싸는 래퍼입니다.
 * - 아이템 전체에 여백, 아래쪽 구분선, hover와 focus ring을 그립니다.
 */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ children, className, ...restProps }, ref) => {
    const { isStretched, size } = useAccordionContext("Accordion.Item");

    return (
      <AccordionPrimitive.Item
        ref={ref}
        className={clsx(styles.item({ size, isStretched }), className)}
        {...restProps}
      >
        {children}
      </AccordionPrimitive.Item>
    );
  },
);

AccordionItem.displayName = "Accordion.Item";

/**
 * Accordion.Trigger
 * - 아코디언을 열고 닫는 헤더/버튼 영역입니다.
 * - Context에서 주입된 size에 따라 스타일(아이콘 크기, 폰트 크기)이 결정됩니다.
 */
export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ children, withPrefixIcon, className, ...restProps }, ref) => {
    const { size } = useAccordionContext("Accordion.Trigger");

    const iconSize = iconSizeByAccordionSizeMap[size];

    return (
      // hover와 focus ring은 Item이 그리므로 Item의 직계 자식인 heading에 상태를 위임한다.
      <AccordionPrimitive.Header className={styles.header} data-interaction-target>
        <AccordionPrimitive.Trigger
          ref={ref}
          className={clsx(styles.trigger, className)}
          {...restProps}
        >
          <span className={styles.labelContainer}>
            {withPrefixIcon && (
              <span className={clsx(styles.iconSlot({ size }), styles.prefixIcon)}>
                <Icon size={iconSize} name={withPrefixIcon} aria-hidden />
              </span>
            )}
            <span className={clsx(titleClassNameByAccordionSizeMap[size], styles.label)}>
              {children}
            </span>
          </span>

          <span className={clsx(styles.iconSlot({ size }), styles.chevron)}>
            <Icon size={iconSize} name='chevron-down' aria-hidden />
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
    );
  },
);

const iconSizeByAccordionSizeMap: Record<AccordionSize, IconSize> = {
  lg: "xl",
  md: "lg",
  sm: "md",
} as const;

const titleClassNameByAccordionSizeMap: Record<AccordionSize, string> = {
  lg: getTitleClassName({ size: "xs" }),
  md: getLabelClassName({ size: "lg", weight: "bold" }),
  sm: getLabelClassName({ size: "md", weight: "bold" }),
};

AccordionTrigger.displayName = "Accordion.Trigger";

/**
 * Accordion.Content
 * - 아코디언이 열렸을 때 보여지는 상세 내용 영역입니다.
 */
export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ children, className, ...restProps }, ref) => {
    const { size } = useAccordionContext("Accordion.Content");
    const bodySize = bodySizeByAccordionSizeMap[size];

    return (
      <AccordionPrimitive.Content
        ref={ref}
        className={clsx(styles.content, className)}
        {...restProps}
      >
        <div className={clsx(getBodyClassName({ size: bodySize }), styles.contentText({ size }))}>
          {children}
        </div>
      </AccordionPrimitive.Content>
    );
  },
);

const bodySizeByAccordionSizeMap: Record<AccordionSize, BodySize> = {
  lg: "lg",
  md: "md",
  sm: "sm",
} as const;

AccordionContent.displayName = "Accordion.Content";

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
};
