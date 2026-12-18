import { clsx } from "clsx";
import { forwardRef } from "react";

import { useCardRootGuard } from "../card.context";
import type { CardDateProps } from "../card.types";
import * as styles from "./card.css";

import { getLabelClassName } from "@/utils/typography";

export const CardDate = forwardRef<HTMLSpanElement, CardDateProps>(
  ({ children, className, ...restProps }, ref) => {
    useCardRootGuard("Card.Date");

    return (
      <span
        ref={ref}
        className={clsx(
          getLabelClassName({ size: "sm", weight: "normal" }),
          styles.date,
          className,
        )}
        {...restProps}
      >
        {children}
      </span>
    );
  },
);

CardDate.displayName = "Card.Date";
