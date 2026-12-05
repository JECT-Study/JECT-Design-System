import { style, styleVariants } from "@vanilla-extract/css";
import { textStyles, vars } from "tokens";

import { breakpoints } from "@/tokens/breakpoints";

export const preview = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.scheme.semantic.spacing["24"],
  width: "min(720px, calc(100vw - 32px))",
  height: 576,
  boxSizing: "border-box",
  padding: vars.scheme.semantic.spacing["40"],
  overflow: "hidden",
  backgroundColor: vars.color.semantic.surface.standard,
  color: vars.color.semantic.object.bolder,
  "@media": {
    [`screen and (max-width: ${breakpoints.mobile.max}px)`]: {
      padding: vars.scheme.semantic.spacing["16"],
    },
  },
});

export const pageTitle = style({ ...textStyles.title["3"], flexShrink: 0, margin: 0 });

export const projectGrid = style({
  display: "grid",
  flexShrink: 0,
  gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
  gap: vars.scheme.semantic.spacing["16"],
});

// 카드의 outline과 shadow는 그대로 두고, 이미지 자리의 각진 모서리만 카드 반경에 맞춰 자른다.
export const projectCard = style({ overflow: "hidden" });

export const titleSlot = style({
  display: "flex",
  alignItems: "center",
  minHeight: textStyles.title["1"].lineHeight,
  width: "100%",
});

export const bodyLines = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: vars.scheme.semantic.spacing["8"],
  minHeight: `calc(${textStyles.body.sm.normal.lineHeight} * 2)`,
  width: "100%",
});

export const projectCaptionSlot = style({
  display: "flex",
  alignItems: "center",
  minHeight: textStyles.label.xs.subtle.lineHeight,
});

export const categoryTabs = style({
  display: "flex",
  flexShrink: 0,
  flexDirection: "column",
  gap: vars.scheme.semantic.spacing["24"],
});

export const posts = style({
  display: "flex",
  flexShrink: 0,
  flexDirection: "column",
  gap: vars.scheme.semantic.spacing["24"],
});

export const metaSlot = style({
  display: "flex",
  alignItems: "center",
  minHeight: textStyles.label.sm.normal.lineHeight,
});

export const memberGrid = style({
  display: "grid",
  flexShrink: 0,
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  columnGap: vars.scheme.semantic.spacing["16"],
  rowGap: vars.scheme.semantic.spacing["32"],
});

export const member = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: vars.scheme.semantic.spacing["12"],
  minWidth: 0,
});

export const memberDetails = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

export const nameSlot = style({
  display: "flex",
  alignItems: "center",
  paddingBlock: vars.scheme.semantic.spacing["4"],
});

export const positionSlot = style({
  display: "flex",
  alignItems: "center",
  minHeight: textStyles.body.sm.normal.lineHeight,
});

export const projectImageSkeleton = style({ width: "100%", aspectRatio: "3 / 2" });

const titleSkeleton = style({ height: textStyles.title["1"].fontSize });

export const projectTitleSkeleton = style([titleSkeleton, { width: "min(180px, 100%)" }]);
export const postTitleSkeleton = style([titleSkeleton, { width: "min(360px, 100%)" }]);

export const bodyLineSkeleton = style({
  width: "100%",
  height: textStyles.body.sm.normal.fontSize,
});

export const projectBodyLastSkeleton = style([bodyLineSkeleton, { width: "min(160px, 100%)" }]);
export const postBodyLastSkeleton = style([bodyLineSkeleton, { width: "min(300px, 100%)" }]);

export const projectCaptionSkeleton = style({
  width: 64,
  height: textStyles.label.xs.subtle.fontSize,
});

const metaSkeleton = style({ height: textStyles.label.sm.normal.fontSize });

export const postAuthorSkeleton = style([metaSkeleton, { width: 40 }]);
export const postDateSkeleton = style([metaSkeleton, { width: 100 }]);

export const postThumbnailSkeleton = style({ width: 80, height: 80 });
export const memberProfileSkeleton = style({ width: 120, height: 120 });

export const memberNameSkeleton = styleVariants({ 48: 48, 56: 56, 64: 64, 72: 72 }, width => ({
  width,
  height: textStyles.label.lg.normal.fontSize,
}));

export const memberPositionSkeleton = styleVariants(
  { 80: 80, 88: 88, 96: 96, 104: 104 },
  width => ({ width, height: textStyles.body.sm.normal.fontSize }),
);
