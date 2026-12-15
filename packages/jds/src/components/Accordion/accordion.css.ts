import { keyframes, style, type StyleRule } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "tokens";
import { focusRing, overlay } from "utils";

import type { AccordionSize } from "./accordion.types";

const motionTransition = `${vars.environment.semantic.duration["300"]} ${vars.environment.semantic.motion.fluent}`;

// hover와 focus ring은 제목 영역 좌우로 16px 넓혀 그린다. stretched면 아이템 밖으로, 아니면 아이템 좌우 여백까지 덮는다.
const LAYER_INSET = `0 calc(${vars.scheme.semantic.spacing["16"]} * -1)`;

export const root = style({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

export const item = recipe({
  base: {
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
  },
  variants: {
    isStretched: {
      // stretched면 내용을 양 끝에 붙이고, 아니면 좌우 16px 안쪽에 둔다.
      true: { paddingInline: vars.scheme.semantic.spacing["0"] },
      false: { paddingInline: vars.scheme.semantic.spacing["16"] },
    },
  },
  defaultVariants: {
    isStretched: true,
  },
});

// Radix가 렌더하는 h3에 남는 브라우저 기본 여백과 글자 스타일을 지운다.
export const header = style({
  margin: 0,
  font: "inherit",
});

// 위아래 여백을 trigger에 두어, hover가 보이는 곳을 모두 눌러서 열고 닫을 수 있게 한다.
const paddingBlockBySize = {
  lg: vars.scheme.semantic.spacing["20"],
  md: vars.scheme.semantic.spacing["16"],
  sm: vars.scheme.semantic.spacing["16"],
} satisfies Record<AccordionSize, string>;

/**
 * hover와 focus ring은 본문이 아니라 제목 영역인 trigger에만 그린다.
 * @see ../../utils/PSEUDO_ELEMENT_POLICY.md
 */
export const trigger = recipe({
  base: [
    overlay({ hierarchy: "tertiary", density: "normal" }),
    focusRing({ border: "inside" }),
    {
      position: "relative",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: vars.scheme.semantic.spacing["16"],
      width: "100%",
      textAlign: "left",
      cursor: "pointer",
      color: vars.color.semantic.object.bolder,
      selectors: {
        // ::before = focusRing, ::after = overlay
        "&::before, &::after": { inset: LAYER_INSET, borderRadius: 0 },
        "&[data-disabled]": {
          pointerEvents: "none",
          cursor: "default",
          color: vars.color.semantic.object.subtler,
        },
      },
    },
  ],
  variants: {
    size: {
      lg: { paddingBlock: paddingBlockBySize.lg },
      md: { paddingBlock: paddingBlockBySize.md },
      sm: { paddingBlock: paddingBlockBySize.sm },
    } satisfies Record<AccordionSize, StyleRule>,
  },
  defaultVariants: {
    size: "md",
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

// 아래쪽 여백은 접히는 영역 안에 두어, 펼치고 접을 때 높이와 함께 움직이게 한다.
export const contentText = recipe({
  base: {
    textAlign: "left",
  },
  variants: {
    size: {
      lg: { paddingBottom: paddingBlockBySize.lg },
      md: { paddingBottom: paddingBlockBySize.md },
      sm: { paddingBottom: paddingBlockBySize.sm },
    } satisfies Record<AccordionSize, StyleRule>,
  },
  defaultVariants: {
    size: "md",
  },
});
