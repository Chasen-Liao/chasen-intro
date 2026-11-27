import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  COLORS,
  MONO,
  SANS_SC,
  SERIF,
  SERIF_SC,
} from "../theme";
import { useResponsive } from "../layout";
import { SceneShell } from "../components/Decor";
import { Kicker } from "../components/Chrome";
import { AnimatedNumber } from "../components/AnimatedNumber";
import { FadeUp, PopLine, TypeLine } from "../components/KineticText";

const BULLETS = [
  "每周 2–3 条 Pi / Agent 实测",
  "新模型、新工具的第一手上手",
  "一个 20 岁大四转 AI 产品经理的真实记录",
];

export const S6Follow: React.FC = () => {
  const frame = useCurrentFrame();
  const { unit, isPortrait, padX, padTop, padBottom } = useResponsive();
  const pulse = 0.55 + Math.sin(frame / 6) * 0.35;

  return (
    <SceneShell duration={180}>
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
        <Kicker index="05" text="FOLLOW" start={2} />

        <div
          style={{
            marginTop: 24 * unit,
            fontFamily: SERIF_SC,
            fontSize: (isPortrait ? 58 : 68) * unit,
            fontWeight: 600,
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          <PopLine segments={["关注我，"]} start={10} stagger={0} />
          <PopLine
            segments={["看第一手实测。"]}
            start={15}
            stagger={0}
            style={{ color: COLORS.accent }}
          />
        </div>

        <div
          style={{
            marginTop: 40 * unit,
            display: "flex",
            flexDirection: "column",
            gap: 20 * unit,
          }}
        >
          {BULLETS.map((bullet, index) => (
            <div
              key={bullet}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 16 * unit,
                fontFamily: SANS_SC,
                fontSize: (isPortrait ? 27 : 30) * unit,
                lineHeight: 1.5,
                color: COLORS.inkSoft,
              }}
            >
              <span
                style={{
                  width: 8 * unit,
                  height: 8 * unit,
                  marginTop: 14 * unit,
                  background: COLORS.accent,
                  flexShrink: 0,
                }}
              />
              <TypeLine
                text={bullet}
                start={24 + index * 13}
                cps={17}
                caret={false}
              />
            </div>
          ))}
        </div>

        <FadeUp start={66} duration={16} style={{ marginTop: 48 * unit }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24 * unit,
              border: `1px solid ${COLORS.ink}`,
              background: "rgba(255,255,255,.32)",
              padding: `${20 * unit}px ${24 * unit}px`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 11 * unit,
                  letterSpacing: "0.24em",
                  color: COLORS.muted,
                }}
              >
                FOLLOW ON X
              </div>
              <div
                style={{
                  marginTop: 6 * unit,
                  display: "flex",
                  alignItems: "center",
                  gap: 10 * unit,
                  fontFamily: SERIF,
                  fontSize: 40 * unit,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: COLORS.ink,
                }}
              >
                <span
                  style={{
                    width: 8 * unit,
                    height: 8 * unit,
                    borderRadius: "50%",
                    background: COLORS.accent,
                    opacity: pulse,
                  }}
                />
                @chasen_liao
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 30 * unit,
                  fontWeight: 500,
                  color: COLORS.accent,
                }}
              >
                <AnimatedNumber to={8.5} start={72} decimals={1} suffix="K" />
              </div>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 10 * unit,
                  letterSpacing: "0.2em",
                  color: COLORS.muted,
                }}
              >
                FOLLOWERS
              </div>
            </div>
          </div>
        </FadeUp>

        <div
          style={{
            marginTop: 18 * unit,
            fontFamily: MONO,
            fontSize: 11 * unit,
            letterSpacing: "0.14em",
            color: COLORS.muted,
            opacity: interpolate(frame, [82, 96], [0, 1], CLAMP),
          }}
        >
          BUILD IN PUBLIC · 跑通的方法和踩过的坑都写
        </div>
      </div>
    </SceneShell>
  );
};
