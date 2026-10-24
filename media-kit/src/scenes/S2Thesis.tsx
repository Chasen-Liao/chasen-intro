import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  CLAMP,
  COLORS,
  EASE_OUT,
  MONO,
  SANS_SC,
  SERIF,
  SERIF_SC,
} from "../theme";
import { useResponsive } from "../layout";
import { SceneShell } from "../components/Decor";
import { Kicker } from "../components/Chrome";
import { FadeUp, PopLine, TypeLine } from "../components/KineticText";

const CHIPS = ["VIBE CODING", "AI AGENT", "新工具实测"];

export const S2Thesis: React.FC = () => {
  const frame = useCurrentFrame();
  const { unit, isPortrait, padX, padTop, padBottom } = useResponsive();

  return (
    <SceneShell duration={180}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          gap: 40 * unit,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Kicker index="01" text="WHAT I DO" start={2} />

          <div
            style={{
              marginTop: 32 * unit,
              fontFamily: SERIF_SC,
              fontSize: (isPortrait ? 84 : 96) * unit,
              fontWeight: 600,
              lineHeight: 1.18,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            <PopLine segments={["把 AI 工具"]} start={12} stagger={0} />
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              <PopLine
                segments={["拆开，"]}
                start={19}
                stagger={0}
                style={{ color: COLORS.accent }}
              />
              <PopLine segments={["用给你看。"]} start={23} stagger={0} />
            </div>
          </div>

          <div
            style={{
              marginTop: 34 * unit,
              fontFamily: SANS_SC,
              fontSize: 31 * unit,
              lineHeight: 1.7,
              color: COLORS.muted,
            }}
          >
            <TypeLine
              text="20 岁大四，在 X 记录每一次真实上手。"
              start={44}
              cps={17}
              caret={false}
            />
          </div>

          <div
            style={{
              marginTop: 42 * unit,
              display: "flex",
              flexWrap: "wrap",
              gap: 10 * unit,
            }}
          >
            {CHIPS.map((chip, index) => (
              <FadeUp key={chip} start={58 + index * 7} duration={12}>
                <span
                  style={{
                    display: "inline-block",
                    padding: `${9 * unit}px ${15 * unit}px`,
                    border: `1px solid ${COLORS.line}`,
                    background: "rgba(255,255,255,.28)",
                    fontFamily: MONO,
                    fontSize: 13 * unit,
                    letterSpacing: "0.16em",
                    color: COLORS.inkSoft,
                  }}
                >
                  {chip}
                </span>
              </FadeUp>
            ))}
          </div>
        </div>

        {isPortrait ? null : (
          <aside
            style={{
              width: 300 * unit,
              borderLeft: `1px solid ${COLORS.line}`,
              paddingLeft: 34 * unit,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 16 * unit,
              opacity: interpolate(frame, [24, 40], [0, 1], {
                ...CLAMP,
                easing: EASE_OUT,
              }),
            }}
          >
            <div
              style={{
                fontFamily: MONO,
                fontSize: 12 * unit,
                letterSpacing: "0.26em",
                color: COLORS.accent,
              }}
            >
              POSITIONING / 定位
            </div>
            <div
              style={{
                fontFamily: SERIF_SC,
                fontSize: 25 * unit,
                lineHeight: 1.6,
                color: COLORS.ink,
              }}
            >
              不搬运通稿，
              <br />
              只写跑通过的东西。
            </div>
            <div
              style={{
                height: 1,
                background: COLORS.line,
                margin: `${6 * unit}px 0`,
              }}
            />
            <div
              style={{
                fontFamily: MONO,
                fontSize: 12 * unit,
                lineHeight: 2,
                letterSpacing: "0.1em",
                color: COLORS.muted,
              }}
            >
              01 · PI / AGENT
              <br />
              02 · NEW TOOLS
              <br />
              03 · LONG-FORM
            </div>
            <div
              style={{
                position: "absolute",
                right: 40 * unit,
                bottom: 20 * unit,
                fontFamily: SERIF,
                fontSize: 210 * unit,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.ink,
                opacity: 0.045,
              }}
            >
              C.
            </div>
          </aside>
        )}
      </div>
    </SceneShell>
  );
};
