import { keyframes, type StyleRule } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "tokens";

import type { SkeletonRadius } from "./skeleton.types";

const shimmer = keyframes({
  from: { transform: "translateX(calc(-175% / 3))" },
  to: { transform: "translateX(calc(-25% / 3))" },
});

const radiusVariants = Object.fromEntries(
  Object.entries(vars.scheme.semantic.radius).map(([radius, borderRadius]) => [
    radius,
    { borderRadius },
  ]),
) as Record<SkeletonRadius, StyleRule>;

export const skeleton = recipe({
  base: {
    display: "block",
    flexShrink: 0,
    pointerEvents: "none",
    userSelect: "none",
    contain: "paint",
    selectors: {
      "&::after": {
        content: '""',
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        width: "300%",
        backgroundImage: `linear-gradient(90deg, ${vars.color.semantic.fill.subtler} 0%, ${vars.color.semantic.fill.subtler} 41.667%, ${vars.color.semantic.fill.subtlest} 50%, ${vars.color.semantic.fill.subtler} 58.333%, ${vars.color.semantic.fill.subtler} 100%)`,
        animationName: shimmer,
        animationDuration: vars.environment.semantic.duration[1500],
        animationTimingFunction: vars.environment.semantic.motion.fluent,
        animationIterationCount: "infinite",
      },
    },
    "@media": {
      "(prefers-reduced-motion: reduce)": {
        backgroundColor: vars.color.semantic.fill.subtler,
        selectors: {
          "&::after": { display: "none" },
        },
      },
      "(forced-colors: active)": {
        outline: `${vars.scheme.semantic.strokeWeight["1"]} solid currentColor`,
        outlineOffset: `calc(${vars.scheme.semantic.strokeWeight["1"]} * -1)`,
      },
    },
  },
  variants: {
    radius: radiusVariants,
  },
});
