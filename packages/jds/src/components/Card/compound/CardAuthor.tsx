import { clsx } from "clsx";
import { forwardRef } from "react";

import { useCardRootGuard } from "../card.context";
import type { CardAuthorProps } from "../card.types";
import * as styles from "./card.css";

import { getLabelClassName } from "@/utils/typography";

export const CardAuthor = forwardRef<HTMLSpanElement, CardAuthorProps>(
  ({ children, className, ...restProps }, ref) => {
    useCardRootGuard("Card.Author");

    return (
      <span
        ref={ref}
        className={clsx(
          getLabelClassName({ size: "sm", weight: "normal" }),
          styles.author,
          className,
        )}
        {...restProps}
      >
        {children}
      </span>
    );
  },
);

CardAuthor.displayName = "Card.Author";
