import { createVar, fallbackVar, style, type StyleRule } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "tokens";
import { focusRing, overlay, overlayColor } from "utils";

import {
  ICON_BUTTON_SIZE_OPTIONS,
  type IconButtonHierarchy,
  type IconButtonSize,
} from "./iconButton.types";
import { sizeMap } from "../../Icon/IconMap";
import { spinnerColorVar } from "../../Spinner/spinner.css";

const iconButtonIconColor = createVar();

/**
 * `hierarchy="accent"`의 색을 덮는 CSS 변수. `IconButton`의 `accentColor` prop과
 * 클래스를 조합하는 Chip, ContentBadge가 사용한다.
 */
export const iconButtonAccentColor = createVar();
export const iconButtonAccentDisabledColor = createVar();

const baseStyles = style({
  position: "relative",
  display: "inline-flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  userSelect: "none",
  textDecoration: "none",
  flexShrink: 0,
  boxSizing: "content-box",
  selectors: {
    "&[data-disabled]": { cursor: "not-allowed" },
  },
});

const neutralHierarchy = (color: string) => ({
  vars: {
    [iconButtonIconColor]: color,
    [overlayColor]: vars.color.semantic.fill.boldest,
  },
  selectors: {
    "&[data-disabled]": {
      vars: { [iconButtonIconColor]: vars.color.semantic.object.subtle },
    },
  },
});

// 버튼 상자는 아이콘과 같은 크기다. 아이콘 크기표에서 값을 읽어 두 크기가 어긋나지 않게 한다.
const iconBoxSize = (size: IconButtonSize) => ({
  width: `${sizeMap[size]}px`,
  height: `${sizeMap[size]}px`,
});

const sizeVariants = {
  "2xs": iconBoxSize("2xs"),
  xs: iconBoxSize("xs"),
  sm: iconBoxSize("sm"),
  md: iconBoxSize("md"),
  lg: iconBoxSize("lg"),
  xl: iconBoxSize("xl"),
  "2xl": iconBoxSize("2xl"),
  "3xl": iconBoxSize("3xl"),
} satisfies Record<IconButtonSize, StyleRule>;

interface TapAreaShape {
  inset: string;
  borderRadius: string;
}
interface PaddingGeometry {
  padding: string;
  borderRadius: string;
}

const tapAreaInsetBySize = {
  "2xs": { inset: "-1px", borderRadius: vars.scheme.semantic.radius["4"] },
  xs: { inset: "-1px", borderRadius: vars.scheme.semantic.radius["4"] },
  sm: { inset: "-2px", borderRadius: vars.scheme.semantic.radius["4"] },
  md: { inset: "-2px", borderRadius: vars.scheme.semantic.radius["4"] },
  lg: { inset: "-3px", borderRadius: vars.scheme.semantic.radius["6"] },
  xl: { inset: "-3px", borderRadius: vars.scheme.semantic.radius["6"] },
  "2xl": { inset: "-4px", borderRadius: vars.scheme.semantic.radius["6"] },
  "3xl": { inset: "-4px", borderRadius: vars.scheme.semantic.radius["6"] },
} satisfies Record<IconButtonSize, TapAreaShape>;

const paddingGeometryBySize = {
  "2xs": {
    padding: vars.scheme.semantic.spacing["4"],
    borderRadius: vars.scheme.semantic.radius["6"],
  },
  xs: {
    padding: vars.scheme.semantic.spacing["4"],
    borderRadius: vars.scheme.semantic.radius["6"],
  },
  sm: {
    padding: vars.scheme.semantic.spacing["6"],
    borderRadius: vars.scheme.semantic.radius["6"],
  },
  md: {
    padding: vars.scheme.semantic.spacing["6"],
    borderRadius: vars.scheme.semantic.radius["6"],
  },
  lg: {
    padding: vars.scheme.semantic.spacing["6"],
    borderRadius: vars.scheme.semantic.radius["8"],
  },
  xl: {
    padding: vars.scheme.semantic.spacing["6"],
    borderRadius: vars.scheme.semantic.radius["8"],
  },
  "2xl": {
    padding: vars.scheme.semantic.spacing["8"],
    borderRadius: vars.scheme.semantic.radius["8"],
  },
  "3xl": {
    padding: vars.scheme.semantic.spacing["8"],
    borderRadius: vars.scheme.semantic.radius["8"],
  },
} satisfies Record<IconButtonSize, PaddingGeometry>;

const elementMatchingPseudoShape = { inset: 0, borderRadius: "inherit" } as const;

const sizeCondensedCompoundVariants = ICON_BUTTON_SIZE_OPTIONS.flatMap(size => [
  {
    variants: { size, condensed: true } as const,
    style: {
      padding: 0,
      borderRadius: 0,
      selectors: {
        "&::before, &::after": tapAreaInsetBySize[size],
      },
    },
  },
  {
    variants: { size, condensed: false } as const,
    style: {
      ...paddingGeometryBySize[size],
      selectors: {
        "&::before, &::after": elementMatchingPseudoShape,
      },
    },
  },
]);

export const root = recipe({
  // pseudo-element 정책: ::before=focusRing, ::after=overlay (../../../utils/PSEUDO_ELEMENT_POLICY.md)
  base: [overlay({ density: "normal" }), focusRing(), baseStyles],
  variants: {
    hierarchy: {
      accent: {
        vars: {
          [iconButtonIconColor]: fallbackVar(
            iconButtonAccentColor,
            vars.color.semantic.accent.normal,
          ),
          [overlayColor]: fallbackVar(iconButtonAccentColor, vars.color.semantic.accent.normal),
        },
        selectors: {
          "&[data-disabled]": {
            vars: {
              [iconButtonIconColor]: fallbackVar(
                iconButtonAccentDisabledColor,
                vars.color.semantic.accent.alpha.subtle,
              ),
            },
          },
        },
      },
      primary: neutralHierarchy(vars.color.semantic.object.boldest),
      secondary: neutralHierarchy(vars.color.semantic.object.neutral),
      tertiary: neutralHierarchy(vars.color.semantic.object.alternative),
    } satisfies Record<IconButtonHierarchy, StyleRule>,
    size: sizeVariants,
    // recipe API 한계: variant를 선언해야 compoundVariants에서 매치 가능
    // 실제 스타일은 sizeCondensedCompoundVariants에서 size × condensed로 결정
    condensed: {
      true: {},
      false: {},
    },
  },
  compoundVariants: sizeCondensedCompoundVariants,
});

export const icon = style({
  color: iconButtonIconColor,
  selectors: {
    "[data-loading] > &": { opacity: 0 },
  },
});

// loadingRoot가 루트에 주입하는 currentColor 대신 아이콘 색을 Spinner 요소에 직접 주입한다.
export const spinner = style({
  vars: { [spinnerColorVar]: iconButtonIconColor },
});
