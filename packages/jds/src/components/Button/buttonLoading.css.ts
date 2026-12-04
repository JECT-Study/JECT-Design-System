import { style } from "@vanilla-extract/css";
import { overlayHoverOpacity, overlayPressedOpacity } from "utils";

import { spinnerColorVar } from "../Spinner/spinner.css";

export const loadingRoot = style({
  selectors: {
    "&[data-loading]": {
      cursor: "progress",
      vars: {
        [overlayHoverOpacity]: "0",
        [overlayPressedOpacity]: "0",
        [spinnerColorVar]: "currentColor",
      },
    },
  },
});

export const loadingContent = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "inherit",
  selectors: {
    "[data-loading] > &": { opacity: 0 },
  },
});

export const loadingSpinner = style({
  position: "absolute",
  inset: 0,
  margin: "auto",
  pointerEvents: "none",
});
