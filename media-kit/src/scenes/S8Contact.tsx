import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CLAMP,
  COLORS,
  EASE_OUT,
  MONO,
  SERIF,
} from "../theme";
import { useResponsive } from "../layout";
import { SceneShell } from "../components/Decor";
import { Kicker } from "../components/Chrome";
import { FadeUp, TypeLine } from "../components/KineticText";
import { PortraitCard } from "../components/PortraitCard";

const CONTACTS = [
  { label: "X / TWITTER", value: "@chasen_liao" },
  { label: "GITHUB", value: "@Chasen-Liao" },
  { label: "BLOG", value: "chasen-clog.cc.cd" },
  { label: "EMAIL", value: "2558891266@qq.com" },
];

export const S8Contact: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const { unit, isPortrait, padX, padTop, padBottom } = useResponsive();
  const sweep = interpolate(frame, [112, 132], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });

  return (
    <SceneShell duration={150}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: `${padTop}px ${padX}px ${padBottom}px`,
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: (isPortrait ? 36 : 56) * unit,
        }}
      >
        <PortraitCard
          width={(isPortrait ? 230 : 280) * unit}
          enterAt={8}
        />

        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Kicker index="07" text="CONTACT" start={4} />

          <div
            style={{
              marginTop: 20 * unit,
              display: "flex",
              alignItems: "baseline",
              fontFamily: SERIF,
              fontSize: (isPortrait ? 78 : 90) * unit,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: COLORS.ink,
            }}
          >
            <TypeLine text="Let's build" start={12} cps={16} caret={false} />
            <span style={{ color: COLORS.accent }}>.</span>
          </div>

          <FadeUp start={30} duration={14} style={{ marginTop: 18 * unit }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9 * unit,
                padding: `${7 * unit}px ${13 * unit}px`,
                border: `1px solid ${COLORS.accent}`,
                fontFamily: MONO,
                fontSize: 11 * unit,
                letterSpacing: "0.2em",
                color: COLORS.accent,
              }}
            >
              <span
                style={{
                  width: 5 * unit,
                  height: 5 * unit,
                  borderRadius: "50%",
                  background: COLORS.accent,
                  opacity: 0.55 + Math.sin(frame / 6) * 0.35,
                }}
              />
              OPEN FOR COLLABORATION
            </span>
          </FadeUp>

          <div
            style={{
              marginTop: 34 * unit,
              display: "grid",
              gridTemplateColumns: isPortrait ? "1fr" : "repeat(2, minmax(0, 1fr))",
              gap: `${18 * unit}px ${34 * unit}px`,
            }}
          >
            {CONTACTS.map((contact, index) => (
              <FadeUp
                key={contact.label}
                start={38 + index * 7}
                duration={13}
              >
                <div
                  style={{
                    borderTop: `1px solid ${COLORS.line}`,
                    paddingTop: 10 * unit,
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: 10 * unit,
                      letterSpacing: "0.2em",
                      color: COLORS.muted,
                    }}
                  >
                    {contact.label}
                  </div>
                  <div
                    style={{
                      marginTop: 5 * unit,
                      fontFamily: MONO,
                      fontSize: 18 * unit,
                      color: COLORS.ink,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {contact.value}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          <div
            style={{
              marginTop: 30 * unit,
              fontFamily: MONO,
              fontSize: 10 * unit,
              letterSpacing: "0.16em",
              color: COLORS.muted,
            }}
          >
            © 2026 CHASEN · CS @ GDUFE · GUANGZHOU, CN
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: height / 2,
          left: 0,
          right: 0,
          height: 2,
          scale: `${sweep} 1`,
          opacity: interpolate(
            frame,
            [112, 116, 128, 132],
            [0, 0.8, 0.5, 0],
            CLAMP,
          ),
          background: `linear-gradient(90deg, transparent, ${COLORS.accent} 12%, ${COLORS.accent} 88%, transparent)`,
          boxShadow: "0 0 30px 5px rgba(240,101,46,.4)",
        }}
      />
    </SceneShell>
  );
};
