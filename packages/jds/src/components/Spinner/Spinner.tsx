import { assignInlineVars } from "@vanilla-extract/dynamic";
import { clsx } from "clsx";
import { forwardRef } from "react";

import * as styles from "./spinner.css";
import type { SpinnerProps } from "./spinner.types";
import { sizeMap } from "../Icon/IconMap";

const ARC_PATH = "M8 2A6 6 0 0 1 13.638 5.948";

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
  ({ size = "md", color, className, style, ...restProps }, ref) => {
    const pixelSize = sizeMap[size];
    const colorStyle = color ? assignInlineVars({ [styles.spinnerColorVar]: color }) : undefined;

    return (
      <svg
        ref={ref}
        {...restProps}
        aria-hidden
        data-part='spinner'
        width={pixelSize}
        height={pixelSize}
        viewBox='0 0 16 16'
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        className={clsx(styles.root, className)}
        style={{ ...colorStyle, ...style }}
      >
        <circle cx={8} cy={8} r={6} data-part='track' className={styles.track} />
        <path d={ARC_PATH} data-part='tail' className={styles.tail} />
        <path d={ARC_PATH} data-part='head' className={styles.head} />
      </svg>
    );
  },
);

Spinner.displayName = "Spinner";
