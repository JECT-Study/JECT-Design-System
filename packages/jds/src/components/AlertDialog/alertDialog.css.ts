import { createVar, fallbackVar, keyframes, style, type StyleRule } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "tokens";
import { focusRing, pxToRem } from "utils";

import type { AlertDialogButtonLayout } from "./alertDialog.types";

const restingTransform = "translate(-50%, -50%)";
const offsetTransform = `translate(-50%, calc(-50% + ${pxToRem(60)}))`;

const overlayFadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const overlayFadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});

const slideIn = keyframes({
  from: {
    opacity: 0,
    transform: offsetTransform,
  },
  to: {
    opacity: 1,
    transform: restingTransform,
  },
});

const slideOut = keyframes({
  from: {
    opacity: 1,
    transform: restingTransform,
  },
  to: {
    opacity: 0,
    transform: offsetTransform,
  },
});

export const overlay = style({
  position: "fixed",
  inset: 0,
  zIndex: vars.environment.semantic.zIndex.overlay,
  backgroundColor: vars.color.semantic.curtain.static.dim,
  selectors: {
    '&[data-state="open"]': {
      animation: `${overlayFadeIn} ${vars.environment.semantic.duration["250"]} ${vars.environment.semantic.motion.entrance}`,
    },
    '&[data-state="closed"]': {
      animation: `${overlayFadeOut} ${vars.environment.semantic.duration["200"]} ${vars.environment.semantic.motion.leave}`,
    },
  },
});

export const positioner = style({
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: restingTransform,
  zIndex: vars.environment.semantic.zIndex.overlay,
  selectors: {
    '&[data-state="open"]': {
      animation: `${slideIn} ${vars.environment.semantic.duration["250"]} ${vars.environment.semantic.motion.entrance}`,
    },
    '&[data-state="closed"]': {
      animation: `${slideOut} ${vars.environment.semantic.duration["200"]} ${vars.environment.semantic.motion.leave}`,
    },
  },
});

const minPanelWidth = pxToRem(400);
const maxPanelWidth = pxToRem(560);
// 화면이 좁으면 좌우 16px 여백을 남기고 줄어들되, 280px 아래로는 줄어들지 않는다.
const availableWidth = `max(${pxToRem(280)}, calc(100% - ${pxToRem(32)}))`;

export const panelWidth = createVar();

export const panel = style({
  display: "flex",
  flexDirection: "column",
  minWidth: `min(${fallbackVar(panelWidth, minPanelWidth)}, ${availableWidth})`,
  maxWidth: `min(${fallbackVar(panelWidth, maxPanelWidth)}, ${availableWidth})`,
  maxHeight: `calc(100dvh - ${pxToRem(32)})`,
  borderRadius: vars.scheme.semantic.radius["12"],
  border: `${vars.scheme.semantic.strokeWeight["1"]} solid ${vars.color.semantic.stroke.subtle}`,
  background: vars.color.semantic.surface.shallow,
  boxShadow: vars.environment.semantic.shadow.overlay,
  overflow: "hidden",
});

/**
 * 포커스는 `scrollBody`가 받고 포커스 링은 이 래퍼가 그린다. `scrollBody`의 `::before`는 콘텐츠와 함께 스크롤되기 때문이다.
 * @see ../../utils/PSEUDO_ELEMENT_POLICY.md
 */
export const scrollRegion = style([
  focusRing({ border: "inside", interaction: "delegated" }),
  {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignSelf: "stretch",
    flex: "1 1 auto",
    minHeight: 0,
    selectors: {
      "&::before": { inset: 0 },
    },
  },
]);

export const scrollBody = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  alignSelf: "stretch",
  flex: "1 1 auto",
  minHeight: 0,
  overflowY: "auto",
  outline: "none",
  paddingInline: vars.scheme.semantic.spacing["20"],
  paddingBottom: vars.scheme.semantic.spacing["12"],
});

export const title = style({
  display: "flex",
  alignItems: "center",
  color: vars.color.semantic.object.bolder,
  cursor: "default",
  margin: 0,
  alignSelf: "stretch",
  flexShrink: 0,
  paddingTop: vars.scheme.semantic.spacing["20"],
  paddingInline: vars.scheme.semantic.spacing["20"],
  paddingBottom: vars.scheme.semantic.spacing["12"],
});

export const footer = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    alignSelf: "stretch",
    flexShrink: 0,
    gap: vars.scheme.semantic.spacing["12"],
    paddingTop: vars.scheme.semantic.spacing["12"],
    paddingInline: vars.scheme.semantic.spacing["20"],
    paddingBottom: vars.scheme.semantic.spacing["20"],
  },
  variants: {
    // 체크박스는 스크롤에 밀리지 않도록 footer에 두되, 간격은 피그마처럼 본문과 16px, 버튼과 24px로 맞춘다.
    // 본문 아래 여백 12px에 footer 위 여백 4px를 더해 16px가 된다.
    hasCheckbox: {
      true: {
        gap: vars.scheme.semantic.spacing["24"],
        paddingTop: vars.scheme.semantic.spacing["4"],
      },
      false: {},
    },
  },
});

export const buttonGroup = recipe({
  base: {
    display: "flex",
    alignSelf: "stretch",
    gap: vars.scheme.semantic.spacing["12"],
    flexShrink: 0,
  },
  variants: {
    buttonLayout: {
      horizontal: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
      },
      vertical: {
        flexDirection: "column",
        alignItems: "stretch",
      },
    } satisfies Record<AlertDialogButtonLayout, StyleRule>,
  },
});

export const bodyText = style({
  alignSelf: "stretch",
  textAlign: "left",
  color: vars.color.semantic.object.normal,
});
