import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  COLORS,
  EASE_OUT,
  MONO,
  SANS_SC,
  SERIF,
} from "../theme";
import { useResponsive } from "../layout";
import { SceneShell } from "../components/Decor";
import { Kicker } from "../components/Chrome";
import { AnimatedNumber } from "../components/AnimatedNumber";
import { FadeUp, PopLine, TypeLine } from "../components/KineticText";

type Stat = {
  label: string;
  to: number;
  decimals?: number;
  suffix: string;
  cn: string;
  note: string;
};

const STATS: Stat[] = [
  {
    label: "X FOLLOWERS",
    to: 8.5,
    decimals: 1,
    suffix: "K+",
    cn: "X 关注",
    note: "持续更新",
  },
  {
    label: "TOP VIEWS",
    to: 234,
    suffix: "K",
    cn: "单篇最高浏览",
    note: "PI / GREP",
  },
  {
    label: "10W+ POSTS",
    to: 3,
    suffix: "篇",
    cn: "10 万+ 内容",
    note: "2026",
  },
  {
    label: "STARS",
    to: 341,
    suffix: "★",
    cn: "代表作 Star",
    note: "PI AGENT DESKTOP",
  },
];

const StatCard: React.FC<{
  stat: Stat;
  index: number;
  start: number;
  minHeight: number;
}> = ({ stat, index, start, minHeight }) => {
  const frame = useCurrentFrame();
  const { unit } = useResponsive();
  const progress = interpolate(frame, [start, start + 13], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });

  return (
    <div
      style={{
        minHeight,
        border: `1px solid ${COLORS.line}`,
        background: "rgba(255,255,255,.28)",
        padding: 22 * unit,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: progress,
        translate: `0px ${(1 - progress) * 28 * unit}px`,
        scale: 0.98 + progress * 0.02,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: MONO,
          fontSize: 11 * unit,
          letterSpacing: "0.16em",
          color: COLORS.muted,
        }}
      >
        <span>{stat.label}</span>
        <span style={{ color: COLORS.accent }}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div style={{ marginTop: 18 * unit }}>
        <div
          style={{
            fontFamily: SERIF,
            fontSize: 76 * unit,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: COLORS.ink,
          }}
        >
          <AnimatedNumber
            to={stat.to}
            start={start + 5}
            decimals={stat.decimals ?? 0}
          />
          <span
            style={{
              fontFamily: MONO,
              fontSize: 23 * unit,
              fontWeight: 500,
              marginLeft: 4 * unit,
              letterSpacing: "0",
            }}
          >
            {stat.suffix}
          </span>
        </div>
        <div
          style={{
            marginTop: 10 * unit,
            fontFamily: SANS_SC,
            fontSize: 23 * unit,
            color: COLORS.inkSoft,
          }}
        >
          {stat.cn}
        </div>
      </div>

      <div
        style={{
          marginTop: 18 * unit,
          paddingTop: 10 * unit,
          borderTop: `1px solid ${COLORS.line}`,
          fontFamily: MONO,
          fontSize: 10 * unit,
          letterSpacing: "0.14em",
          color: COLORS.muted,
        }}
      >
        {stat.note}
      </div>
    </div>
  );
};

export const S3Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const { unit, isPortrait, padX, padTop, padBottom } = useResponsive();

  return (
    <SceneShell duration={270}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Kicker index="02" text="REACH" start={2} />

        <div
          style={{
            marginTop: 22 * unit,
            fontFamily: SANS_SC,
            fontSize: (isPortrait ? 58 : 66) * unit,
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          <PopLine segments={["先看数据。"]} start={10} stagger={0} />
        </div>

        <div
          style={{
            marginTop: 12 * unit,
            fontFamily: SANS_SC,
            fontSize: 24 * unit,
            color: COLORS.muted,
          }}
        >
          <TypeLine
            text="X 上真实发生的触达，不掺水。"
            start={24}
            cps={18}
            caret={false}
          />
        </div>

        <div
          style={{
            position: "relative",
            height: 1,
            background: COLORS.line,
            marginTop: 34 * unit,
            marginBottom: 18 * unit,
            opacity: interpolate(frame, [28, 44], [0, 1], CLAMP),
          }}
        >
          {STATS.map((stat, index) => (
            <span
              key={stat.label}
              style={{
                position: "absolute",
                top: -4,
                left: `${(index / STATS.length) * 100}%`,
                width: 1,
                height: 9,
                background: COLORS.accent,
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${isPortrait ? 2 : 4}, 1fr)`,
            gap: 14 * unit,
          }}
        >
          {STATS.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              start={34 + index * 7}
              minHeight={(isPortrait ? 200 : 248) * unit}
            />
          ))}
        </div>

        <FadeUp start={84} duration={16}>
          <div
            style={{
              marginTop: 22 * unit,
              fontFamily: MONO,
              fontSize: 12 * unit,
              letterSpacing: "0.14em",
              color: COLORS.muted,
            }}
          >
            数据截至 2026.11 · X @chasen_liao / GitHub @Chasen-Liao
          </div>
        </FadeUp>
      </div>
    </SceneShell>
  );
};
