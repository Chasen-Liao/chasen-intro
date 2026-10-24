import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, COLORS, MONO, SERIF } from "../theme";
import { SCENES, TOTAL_FRAMES } from "../timing";
import { useResponsive } from "../layout";
import { TypeLine } from "./KineticText";

export const Kicker: React.FC<{
  index: string;
  text: string;
  start?: number;
}> = ({ index, text, start = 4 }) => {
  const { unit } = useResponsive();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10 * unit,
        fontFamily: MONO,
        fontSize: 17 * unit,
        fontWeight: 500,
        letterSpacing: "0.34em",
        color: COLORS.muted,
        textTransform: "uppercase",
      }}
    >
      <span style={{ color: COLORS.accent }}>[</span>
      <TypeLine
        text={`${index} / ${text}`}
        start={start}
        cps={26}
        caret
        style={{ letterSpacing: "0.26em" }}
      />
      <span style={{ color: COLORS.accent }}>]</span>
    </div>
  );
};

export const TopChrome: React.FC = () => {
  const frame = useCurrentFrame();
  const { padX, unit } = useResponsive();
  const opacity = interpolate(
    frame,
    [110, 132, TOTAL_FRAMES - 40, TOTAL_FRAMES - 20],
    [0, 1, 1, 0],
    CLAMP,
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 38 * unit,
        left: padX,
        right: padX,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity: opacity * 0.78,
        fontFamily: MONO,
        fontSize: 12 * unit,
        letterSpacing: "0.22em",
        color: COLORS.muted,
      }}
    >
      <span style={{ fontFamily: SERIF, fontSize: 20 * unit, letterSpacing: "-0.02em", color: COLORS.ink }}>
        Chasen
      </span>
      <span>MEDIA KIT / 2026 · DATA AS OF 2026.10</span>
    </div>
  );
};

export const BottomTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { isPortrait, unit } = useResponsive();
  const opacity = interpolate(
    frame,
    [110, 132, TOTAL_FRAMES - 40, TOTAL_FRAMES - 20],
    [0, 1, 1, 0],
    CLAMP,
  );
  const activeIndex = Math.max(
    0,
    SCENES.findIndex(
      (scene) => frame >= scene.from && frame < scene.from + scene.duration,
    ),
  );
  const active = SCENES[activeIndex];
  const pad = (isPortrait ? 64 : 104) * unit;
  const progress = Math.min(1, frame / TOTAL_FRAMES);
  const totalNav = String(SCENES.length).padStart(2, "0");

  return (
    <div
      style={{
        position: "absolute",
        left: pad,
        right: pad,
        bottom: 34 * unit,
        opacity: opacity * 0.62,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          fontFamily: MONO,
          fontSize: 12 * unit,
          letterSpacing: "0.22em",
          color: COLORS.muted,
          marginBottom: 10 * unit,
        }}
      >
        <span>
          <span style={{ color: COLORS.accent }}>
            {String(activeIndex + 1).padStart(2, "0")}
          </span>{" "}
          — {active.nav}
        </span>
        <span>
          {String(activeIndex + 1).padStart(2, "0")} / {totalNav}
        </span>
      </div>
      <div
        style={{
          position: "relative",
          height: 1,
          background: COLORS.line,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${progress * 100}%`,
            background: COLORS.accent,
          }}
        />
        {SCENES.map((scene) => (
          <div
            key={scene.id}
            style={{
              position: "absolute",
              top: -3,
              left: `${(scene.from / TOTAL_FRAMES) * 100}%`,
              width: 1,
              height: 7,
              background: COLORS.line,
            }}
          />
        ))}
      </div>
    </div>
  );
};
