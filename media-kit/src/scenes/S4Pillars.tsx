import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  COLORS,
  EASE_OUT,
  MONO,
  SANS_SC,
  SERIF_SC,
} from "../theme";
import { useResponsive } from "../layout";
import { SceneShell } from "../components/Decor";
import { Kicker } from "../components/Chrome";
import { PopLine } from "../components/KineticText";

type Pillar = {
  en: string;
  title: string;
  desc: string;
  metric: string;
};

const PILLARS: Pillar[] = [
  {
    en: "PI / AGENT 实测",
    title: "把工具链拆开给你看",
    desc: "Pi 的 grep、工具、插件，逐个实测，给出能复用的结论。",
    metric: "234K · 单篇最高浏览",
  },
  {
    en: "NEW TOOLS",
    title: "新工具 / 新模型上手",
    desc: "第一时间体验，写清楚能做什么、坑在哪里，不搬运通稿。",
    metric: "WEEKLY · 持续更新",
  },
  {
    en: "LONG-FORM",
    title: "Agent 工程长文",
    desc: "万字学习路线、Harness 搭建与工程实践，系统讲透。",
    metric: "143K / 130K · 长文浏览",
  },
];

const PillarCard: React.FC<{
  pillar: Pillar;
  index: number;
  start: number;
  unit: number;
  isPortrait: boolean;
}> = ({ pillar, index, start, unit, isPortrait }) => {
  const frame = useCurrentFrame();
  const rule = interpolate(frame, [start, start + 14], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  const content = interpolate(frame, [start + 4, start + 18], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });

  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        position: "relative",
        borderTop: `1px solid ${COLORS.line}`,
        paddingTop: 20 * unit,
        paddingBottom: isPortrait ? 10 * unit : 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -1,
          left: 0,
          width: `${rule * 100}%`,
          height: 1,
          background: COLORS.accent,
        }}
      />
      <div
        style={{
          opacity: content,
          translate: `0px ${(1 - content) * 20 * unit}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            fontFamily: MONO,
            fontSize: 12 * unit,
            letterSpacing: "0.16em",
            color: COLORS.muted,
          }}
        >
          <span style={{ color: COLORS.accent }}>
            0{index + 1}
          </span>
          <span>{pillar.en}</span>
        </div>

        <div
          style={{
            marginTop: 22 * unit,
            fontFamily: SERIF_SC,
            fontSize: (isPortrait ? 34 : 36) * unit,
            fontWeight: 600,
            lineHeight: 1.35,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          {pillar.title}
        </div>

        <div
          style={{
            marginTop: 14 * unit,
            fontFamily: SANS_SC,
            fontSize: 22 * unit,
            lineHeight: 1.65,
            color: COLORS.muted,
          }}
        >
          {pillar.desc}
        </div>

        <div
          style={{
            marginTop: 22 * unit,
            fontFamily: MONO,
            fontSize: 13 * unit,
            letterSpacing: "0.12em",
            color: COLORS.accent,
          }}
        >
          {pillar.metric}
        </div>
      </div>
    </div>
  );
};

export const S4Pillars: React.FC = () => {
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
        <Kicker index="03" text="CONTENT" start={2} />

        <div
          style={{
            marginTop: 22 * unit,
            fontFamily: SERIF_SC,
            fontSize: (isPortrait ? 54 : 62) * unit,
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          <PopLine segments={["三个栏目，持续更新。"]} start={10} stagger={0} />
        </div>

        <div
          style={{
            marginTop: 46 * unit,
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            gap: isPortrait ? 34 * unit : 44 * unit,
          }}
        >
          {PILLARS.map((pillar, index) => (
            <PillarCard
              key={pillar.en}
              pillar={pillar}
              index={index}
              start={24 + index * 16}
              unit={unit}
              isPortrait={isPortrait}
            />
          ))}
        </div>
      </div>
    </SceneShell>
  );
};
