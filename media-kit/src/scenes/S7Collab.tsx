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
import { FadeUp, PopLine, TypeLine } from "../components/KineticText";

const COLLABS = [
  {
    title: "产品实测",
    desc: "新工具、新模型的首发体验",
  },
  {
    title: "工具教程",
    desc: "从 0 到跑通的操作内容",
  },
  {
    title: "长文评测",
    desc: "深度对比与工程视角",
  },
  {
    title: "品牌内容",
    desc: "面向 AI 开发者受众定制",
  },
];

const CollabTile: React.FC<{
  index: number;
  title: string;
  desc: string;
  start: number;
  unit: number;
}> = ({ index, title, desc, start, unit }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [start, start + 14], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });

  return (
    <div
      style={{
        border: `1px solid ${COLORS.line}`,
        background: "rgba(255,255,255,.26)",
        padding: 22 * unit,
        minHeight: 150 * unit,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: progress,
        translate: `0px ${(1 - progress) * 24 * unit}px`,
        scale: 0.98 + progress * 0.02,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: MONO,
          fontSize: 11 * unit,
          letterSpacing: "0.18em",
          color: COLORS.muted,
        }}
      >
        <span>0{index + 1}</span>
        <span style={{ color: COLORS.accent }}>OPEN</span>
      </div>
      <div>
        <div
          style={{
            fontFamily: SERIF_SC,
            fontSize: 32 * unit,
            fontWeight: 600,
            color: COLORS.ink,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 8 * unit,
            fontFamily: SANS_SC,
            fontSize: 20 * unit,
            lineHeight: 1.5,
            color: COLORS.muted,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const S7Collab: React.FC = () => {
  const { unit, isPortrait, padX, padTop, padBottom } = useResponsive();

  return (
    <SceneShell duration={150}>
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
        <Kicker index="06" text="COLLABORATION" start={2} />

        <div
          style={{
            marginTop: 20 * unit,
            fontFamily: SERIF_SC,
            fontSize: (isPortrait ? 56 : 64) * unit,
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          <PopLine segments={["一起做点东西。"]} start={8} stagger={0} />
        </div>

        <div
          style={{
            marginTop: 10 * unit,
            fontFamily: SANS_SC,
            fontSize: 23 * unit,
            color: COLORS.muted,
          }}
        >
          <TypeLine
            text="面向中文 AI 开发者与产品人。"
            start={16}
            cps={20}
            caret={false}
          />
        </div>

        <div
          style={{
            marginTop: 32 * unit,
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14 * unit,
          }}
        >
          {COLLABS.map((collab, index) => (
            <CollabTile
              key={collab.title}
              index={index}
              title={collab.title}
              desc={collab.desc}
              start={24 + index * 9}
              unit={unit}
            />
          ))}
        </div>

        <FadeUp start={64} duration={16} style={{ marginTop: 26 * unit }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 14 * unit,
              fontFamily: MONO,
              fontSize: 14 * unit,
              letterSpacing: "0.12em",
              color: COLORS.inkSoft,
            }}
          >
            <span style={{ color: COLORS.accent }}>商务合作</span>
            <span>2558891266@qq.com</span>
          </div>
        </FadeUp>
      </div>
    </SceneShell>
  );
};
