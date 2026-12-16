import { style } from "@vanilla-extract/css";

import { vars } from "../../tokens/vars.css";
import { dividerColorVar } from "../Divider/divider.css";
import { calendarBodyWidth, calendarPadding } from "./parts/Calendar";

export const root = style({
  vars: {
    [dividerColorVar]: vars.color.semantic.stroke.alpha.subtle,
  },
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  width: `calc(${calendarBodyWidth} + 2 * ${calendarPadding})`,
  alignItems: "flex-start",
  backgroundColor: vars.color.semantic.surface.shallow,
  borderRadius: vars.scheme.semantic.radius["12"],
  // outline은 레이아웃 박스를 차지하지 않는다. 음수 offset으로 피그마처럼 상자 안쪽에 그린다.
  outline: `${vars.scheme.semantic.strokeWeight["1"]} solid ${vars.color.semantic.stroke.subtle}`,
  outlineOffset: `calc(${vars.scheme.semantic.strokeWeight["1"]} * -1)`,
  boxShadow: vars.environment.semantic.shadow.floated,
  overflow: "clip",
});

export const optionListArea = style({
  boxSizing: "border-box",
  display: "flex",
  width: "100%",
  padding: calendarPadding,
});
