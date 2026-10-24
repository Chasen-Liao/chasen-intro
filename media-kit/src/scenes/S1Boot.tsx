import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, COLORS, EASE_OUT, EASE_SNAP, MONO, SERIF } from "../theme";
import { useResponsive } from "../layout";
import { SceneShell } from "../components/Decor";
import { TypeLine } from "../components/KineticText";

const Wordmark: React.FC = () => {
  const frame = useCurrentFrame();
  const { unit } = useResponsive();
  const letters = "Chasen".split("");

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        fontFamily: SERIF,
        fontSize: 218 * unit,
        fontWeight: 600,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        color: COLORS.ink,
      }}
    >
      {letters.map((letter, index) => {
        const start = 14 + index * 1.7;
        const rise = interpolate(frame, [start, start + 16], [0, 1], {
          ...CLAMP,
          easing: EASE_OUT,
        });
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              overflow: "hidden",
              paddingBottom: 8 * unit,
            }}
          >
            <span
              style={{
                display: "inline-block",
                translate: `0px ${(1 - rise) * 250 * unit}px`,
              }}
            >
              {letter}
            </span>
          </span>
        );
      })}
      <span
        style={{
          width: 18 * unit,
          height: 18 * unit,
          borderRadius: "50%",
          background: COLORS.accent,
          marginLeft: 10 * unit,
          marginTop: 20 * unit,
          scale: interpolate(frame, [30, 42], [0, 1], {
            ...CLAMP,
            easing: EASE_SNAP,
          }),
          boxShadow: "0 0 18px 3px rgba(240,101,46,.35)",
        }}
      />
    </div>
  );
};

const PowerOn: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const lineScale = interpolate(frame, [0, 7], [0, 1], {
    ...CLAMP,
    easing: Easing.bezier(0.2, 0.9, 0.2, 1),
  });
  const lineOpacity = interpolate(frame, [0, 1, 7, 18], [0, 1, 1, 0], CLAMP);
  const flash = interpolate(frame, [0, 2, 8], [0.42, 0.22, 0], CLAMP);

  return (
    <>
      <AbsoluteFill
        style={{
          opacity: flash,
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,.9), rgba(240,101,46,.35) 30%, transparent 65%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: height / 2,
          left: 0,
          width,
          height: 1.5,
          scale: `${lineScale} 1`,
          opacity: lineOpacity,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent} 15%, ${COLORS.accent} 85%, transparent)`,
          boxShadow: "0 0 22px 3px rgba(240,101,46,.5)",
        }}
      />
    </>
  );
};

export const S1Boot: React.FC = () => {
  const frame = useCurrentFrame();
  const { unit } = useResponsive();

  return (
    <SceneShell duration={120}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: -20 * unit,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10 * unit,
              marginBottom: 22 * unit,
              fontFamily: MONO,
              fontSize: 18 * unit,
              fontWeight: 500,
              letterSpacing: "0.36em",
              color: COLORS.muted,
            }}
          >
            <span style={{ color: COLORS.accent }}>[</span>
            <TypeLine text="MEDIA KIT / 2026" start={8} cps={22} />
            <span style={{ color: COLORS.accent }}>]</span>
          </div>

          <Wordmark />

          <div
            style={{
              height: 1,
              width: 470 * unit,
              background: COLORS.ink,
              opacity: 0.28,
              marginTop: 30 * unit,
              scale: interpolate(frame, [46, 62], [0, 1], {
                ...CLAMP,
                easing: EASE_OUT,
              }),
            }}
          />

          <div
            style={{
              marginTop: 26 * unit,
              fontFamily: MONO,
              fontSize: 20 * unit,
              letterSpacing: "0.3em",
              color: COLORS.ink,
            }}
          >
            <TypeLine
              text="AI NATIVE CREATOR · BUILD LOG"
              start={52}
              cps={24}
              caret={false}
            />
          </div>
        </div>
      </AbsoluteFill>

      <PowerOn />
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 130 * unit,
          opacity: interpolate(frame, [76, 90], [0, 1], CLAMP),
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 12 * unit,
            letterSpacing: "0.3em",
            color: COLORS.muted,
          }}
        >
          20 · GUANGZHOU · N 23°08′ E 113°15′
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
