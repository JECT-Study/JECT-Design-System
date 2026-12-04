import type { ComponentPropsWithoutRef } from "react";

export const SPINNER_SIZE_OPTIONS = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;

export type SpinnerSize = (typeof SPINNER_SIZE_OPTIONS)[number];

export interface SpinnerProps extends Omit<
  ComponentPropsWithoutRef<"svg">,
  "children" | "aria-hidden" | "color"
> {
  size?: SpinnerSize;
  /** 선 색상. 기본값은 `semantic.object.bolder` */
  color?: string;
}
