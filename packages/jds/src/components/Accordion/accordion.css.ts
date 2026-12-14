import { keyframes, style, type StyleRule } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "tokens";
import { focusRing, overlay } from "utils";

import type { AccordionSize } from "./accordion.types";

const motionTransition = `${vars.environment.semantic.duration["300"]} ${vars.environment.semantic.motion.fluent}`;

const STRETCHED_LAYER_INSET = `0 calc(${vars.scheme.semantic.spacing["16"]} * -1)`;

export const root = style({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

/**
 * hover, focus ring은 아이템 전체에 그린다. 실제 조작은 heading 안의 trigger가 받으므로 heading에 상태를 위임한다.
 * @see ../../utils/PSEUDO_ELEMENT_POLICY.md
 */
const itemBase = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  // 구분선은 레이아웃 박스를 차지하지 않도록 아래쪽 한 면만 inset box-shadow로 그린다.
  boxShadow: `inset 0 calc(${vars.scheme.semantic.strokeWeight["1"]} * -1) 0 ${vars.color.semantic.stroke.alpha.subtle}`,
  "@media": {
    // 고대비 모드는 box-shadow를 지우므로 border로 구분선을 되살린다.
    "(forced-colors: active)": {
      borderBottom: `${vars.scheme.semantic.strokeWeight["1"]} solid currentColor`,
    },
  },
  selectors: {
    // ::before = focusRing, ::after = overlay
    "&::before, &::after": { inset: 0, borderRadius: 0 },
  },
});

export const item = recipe({
  base: [
    overlay({ hierarchy: "tertiary", density: "normal", interaction: "delegated" }),
    focusRing({ border: "inside", interaction: "delegated" }),
    itemBase,
  ],
  variants: {
    size: {
      lg: { paddingBlock: vars.scheme.semantic.spacing["20"] },
      md: { paddingBlock: vars.scheme.semantic.spacing["16"] },
      sm: { paddingBlock: vars.scheme.semantic.spacing["16"] },
    } satisfies Record<AccordionSize, StyleRule>,
    isStretched: {
      // 내용은 양 끝에 붙이고, hover와 focus ring은 좌우로 넓혀 그린다.
      true: {
        paddingInline: vars.scheme.semantic.spacing["0"],
        selectors: { "&::before, &::after": { inset: STRETCHED_LAYER_INSET } },
      },
      false: { paddingInline: vars.scheme.semantic.spacing["16"] },
    },
  },
  defaultVariants: {
    size: "md",
    isStretched: true,
  },
});

// Radix가 렌더하는 h3에 남는 브라우저 기본 여백과 글자 스타일을 지운다.
export const header = style({
  margin: 0,
  font: "inherit",
});

export const trigger = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: vars.scheme.semantic.spacing["16"],
  width: "100%",
  textAlign: "left",
  cursor: "pointer",
  color: vars.color.semantic.object.bolder,
  selectors: {
    "&[data-disabled]": {
      pointerEvents: "none",
      cursor: "default",
      color: vars.color.semantic.object.subtler,
    },
  },
});

export const labelContainer = style({
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  gap: vars.scheme.semantic.spacing["8"],
  flex: 1,
  minWidth: 0,
});

export const label = style({
  flex: 1,
  minWidth: 0,
  color: "inherit",
  cursor: "inherit",
  textAlign: "left",
  textWrap: "wrap",
  overflowWrap: "break-word",
});

// 아이콘 위아래 1px로 아이콘 높이를 제목 한 줄 높이에 맞춘다.
// 제목이 여러 줄이어도 아이콘은 첫 줄 가운데에 둔다. 칸 높이를 제목 한 줄 높이에 맞춘다.
export const iconSlot = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  variants: {
    size: {
      lg: { height: vars.typo.primitive.font.lineHeight.title["1"] },
      md: { height: vars.typo.primitive.font.lineHeight.label.lg },
      sm: { height: vars.typo.primitive.font.lineHeight.label.md },
    } satisfies Record<AccordionSize, StyleRule>,
  },
  defaultVariants: {
    size: "md",
  },
});

// 피그마는 비활성일 때 앞 아이콘만 제목, chevron, 본문(`object.subtler`)보다 한 단계 진한 `object.subtle`을 쓴다.
export const prefixIcon = style({
  selectors: {
    [`${trigger}[data-disabled] &`]: {
      color: vars.color.semantic.object.subtle,
    },
  },
});

export const chevron = style({
  display: "flex",
  alignItems: "center",
  transition: `transform ${motionTransition}`,
  selectors: {
    '[data-state="open"] &': {
      transform: "rotate(180deg)",
    },
  },
});

const RADIX_ACCORDION_CONTENT_HEIGHT_VAR = "var(--radix-accordion-content-height)";

const slideDown = keyframes({
  from: { height: 0 },
  to: { height: RADIX_ACCORDION_CONTENT_HEIGHT_VAR },
});

const slideUp = keyframes({
  from: { height: RADIX_ACCORDION_CONTENT_HEIGHT_VAR },
  to: { height: 0 },
});

export const content = style({
  overflow: "hidden",
  color: vars.color.semantic.object.normal,
  willChange: "height",
  selectors: {
    "&[data-disabled]": {
      color: vars.color.semantic.object.subtler,
    },
    '&[data-state="open"]': {
      animation: `${slideDown} ${motionTransition}`,
    },
    '&[data-state="closed"]': {
      animation: `${slideUp} ${motionTransition}`,
    },
  },
});

// 제목과 본문 사이 간격은 접히는 영역 안에 두어, 펼치고 접을 때 높이와 함께 움직이게 한다.
export const contentText = recipe({
  base: {
    textAlign: "left",
  },
  variants: {
    size: {
      lg: { paddingTop: vars.scheme.semantic.spacing["10"] },
      md: { paddingTop: vars.scheme.semantic.spacing["8"] },
      sm: { paddingTop: vars.scheme.semantic.spacing["6"] },
    } satisfies Record<AccordionSize, StyleRule>,
  },
  defaultVariants: {
    size: "md",
  },
});
