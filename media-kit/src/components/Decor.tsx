import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, COLORS, EASE_OUT } from "../theme";
import { CUT_FRAMES, TOTAL_FRAMES } from "../timing";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const Grain: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage: GRAIN,
      opacity: 0.05,
      mixBlendMode: "multiply",
      pointerEvents: "none",
    }}
  />
);

export const BlueprintGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const scale = interpolate(frame, [0, TOTAL_FRAMES], [1.04, 1], CLAMP);
  const cell = Math.round(Math.min(width, 1080) / 9);

  return (
    <AbsoluteFill
      style={{
        opacity: 0.7,
        scale,
        backgroundImage: `linear-gradient(rgba(26,23,20,.055) 1px, transparent 1px),
          linear-gradient(90deg, rgba(26,23,20,.055) 1px, transparent 1px)`,
        backgroundSize: `${cell}px ${cell}px`,
        WebkitMaskImage:
          "radial-gradient(ellipse 78% 72% at 50% 46%, #000 22%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 78% 72% at 50% 46%, #000 22%, transparent 100%)",
      }}
    />
  );
};

const CornerTrace: React.FC<{
  corner: "tl" | "tr" | "bl" | "br";
  delay: number;
}> = ({ corner, delay }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const size = (isPortrait ? 150 : 190) * (Math.min(width, height) / 1080);
  const inset = (isPortrait ? 40 : 56) * (Math.min(width, height) / 1080);
  const draw = interpolate(frame, [delay, delay + 20], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  const dots = interpolate(frame, [delay + 12, delay + 26], [0, 1], CLAMP);

  return (
    <svg
      viewBox="0 0 144 144"
      width={size}
      height={size}
      style={{
        position: "absolute",
        top: corner.startsWith("t") ? inset : undefined,
        bottom: corner.startsWith("b") ? inset : undefined,
        left: corner.endsWith("l") ? inset : undefined,
        right: corner.endsWith("r") ? inset : undefined,
        color: COLORS.line,
        scale: {
          tl: "1 1",
          tr: "-1 1",
          bl: "1 -1",
          br: "-1 -1",
        }[corner],
      }}
    >
      <g fill="none" stroke="currentColor" strokeWidth={1}>
        <path
          d="M14 132V40L40 14H132 M22 94V44L44 22H94"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
        />
        <path
          d="M30 82V48L48 30H82 M38 66V52L52 38H66"
          opacity={0.6}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
        />
        <path
          d="M6 64H14 M6 80H14 M6 96H14 M64 6V14 M80 6V14 M96 6V14"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
        />
      </g>
      <g fill="currentColor" opacity={dots}>
        <circle cx="14" cy="132" r="2.5" />
        <circle cx="132" cy="14" r="2.5" />
        <circle cx="22" cy="94" r="2" />
        <circle cx="94" cy="22" r="2" />
        <rect x="5" y="46" width="2" height="2" />
        <rect x="5" y="112" width="2" height="2" />
        <rect x="21" y="118" width="2" height="2" />
        <rect x="29" y="103" width="2" height="2" />
        <rect x="46" y="5" width="2" height="2" />
        <rect x="112" y="5" width="2" height="2" />
        <rect x="118" y="21" width="2" height="2" />
        <rect x="103" y="29" width="2" height="2" />
      </g>
    </svg>
  );
};

export const CornerTraces: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 18, 130, 170, TOTAL_FRAMES - 40, TOTAL_FRAMES],
    [0, 0.75, 0.75, 0.3, 0.3, 0],
    CLAMP,
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <CornerTrace corner="tl" delay={2} />
      <CornerTrace corner="tr" delay={5} />
      <CornerTrace corner="bl" delay={8} />
      <CornerTrace corner="br" delay={11} />
    </AbsoluteFill>
  );
};

export const CutSweep: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const active = CUT_FRAMES.find(
    (cut) => frame >= cut && frame < cut + 16,
  );

  if (active === undefined) {
    return null;
  }

  const progress = interpolate(frame, [active, active + 14], [0, 1], {
    ...CLAMP,
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const opacity = interpolate(
    frame,
    [active, active + 2, active + 12, active + 16],
    [0, 0.6, 0.45, 0],
    CLAMP,
  );

  return (
    <div
      style={{
        position: "absolute",
        top: progress * height,
        left: 0,
        right: 0,
        height: 2,
        opacity,
        background: `linear-gradient(90deg, transparent, ${COLORS.accent} 12%, ${COLORS.accent} 88%, transparent)`,
        boxShadow: "0 0 26px 4px rgba(240,101,46,.38)",
      }}
    />
  );
};

export const SceneShell: React.FC<{
  duration: number;
  children: React.ReactNode;
}> = ({ duration, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 9, duration - 10, duration],
    [0, 1, 1, 0],
    CLAMP,
  );

  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
