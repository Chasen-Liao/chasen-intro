import { Easing, interpolate } from "remotion";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMono } from "@remotion/google-fonts/RobotoMono";
import { loadFont as loadSerifSC } from "@remotion/google-fonts/NotoSerifSC";
import { loadFont as loadSansSC } from "@remotion/google-fonts/NotoSansSC";

export const SERIF = loadPlayfair("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
}).fontFamily;

export const MONO = loadMono("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
}).fontFamily;

export const SERIF_SC = loadSerifSC("normal", {
  weights: ["500", "600"],
  subsets: ["chinese-simplified", "latin"],
}).fontFamily;

export const SANS_SC = loadSansSC("normal", {
  weights: ["400", "500"],
  subsets: ["chinese-simplified", "latin"],
}).fontFamily;

export const COLORS = {
  paper: "#F4EFE6",
  ink: "#1A1714",
  accent: "#F0652E",
  line: "#C9C0B2",
  muted: "#7d756a",
  inkSoft: "#3a342d",
  cyan: "#87E1F0",
} as const;

export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_SNAP = Easing.bezier(0.34, 1.4, 0.5, 1);

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export const fade = (
  frame: number,
  start: number,
  duration: number,
  easing = EASE_OUT,
) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    ...CLAMP,
    easing,
  });
