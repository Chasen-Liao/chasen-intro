import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE_OUT } from "../theme";

type AnimatedNumberProps = {
  to: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
};

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  to,
  start = 0,
  duration = 36,
  decimals = 0,
  prefix = "",
  suffix = "",
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [start, start + duration], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });

  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}
      {(to * progress).toFixed(decimals)}
      {suffix}
    </span>
  );
};
