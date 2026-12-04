import { createVar, fallbackVar, keyframes, style } from "@vanilla-extract/css";
import { vars } from "tokens";

/**
 * Spinner 선 색상을 담는 CSS 변수. 외부에서는 `color` prop으로 주입하고,
 * JDS 내부 컴포넌트는 이 변수를 직접 지정한다.
 *
 * 값을 주입하지 않으면 semantic.object.bolder로 fallback된다.
 */
export const spinnerColorVar = createVar();

export const root = style({
  display: "block",
  flexShrink: 0,
  color: fallbackVar(spinnerColorVar, vars.color.semantic.object.bolder),
});

export const track = style({
  opacity: `calc(${vars.scheme.semantic.opacity["29"]} / 100)`,
});

const tailRotate = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "50%": { transform: "rotate(360deg)" },
  "100%": { transform: "rotate(720deg)" },
});

const headRotate = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "50%": { transform: "rotate(430deg)" },
  "100%": { transform: "rotate(720deg)" },
});

// head, tail이 함께 바꿔 쓰는 전용 keyframes. 설정을 토글하면 둘의 animation-name이
// 동시에 바뀌어 같은 시점에 재시작하므로 두 호의 위상이 어긋나지 않는다.
const reducedRotate = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(720deg)" },
});

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const arc = style({
  transformBox: "view-box",
  transformOrigin: "50% 50%",
  animationDuration: `calc(${vars.environment.semantic.duration["1000"]} * 2)`,
  animationTimingFunction: vars.environment.semantic.motion.fluent,
  animationIterationCount: "infinite",
  "@media": {
    [REDUCED_MOTION]: {
      animationDuration: `calc(${vars.environment.semantic.duration["1000"]} * 4)`,
      animationTimingFunction: "linear",
    },
  },
});

export const tail = style([
  arc,
  { animationName: tailRotate, "@media": { [REDUCED_MOTION]: { animationName: reducedRotate } } },
]);

export const head = style([
  arc,
  { animationName: headRotate, "@media": { [REDUCED_MOTION]: { animationName: reducedRotate } } },
]);
