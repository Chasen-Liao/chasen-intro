import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CLAMP, COLORS, EASE_SNAP, MONO, SERIF } from "../theme";

type PortraitCardProps = {
  width: number;
  enterAt?: number;
};

export const PortraitCard: React.FC<PortraitCardProps> = ({
  width,
  enterAt = 0,
}) => {
  const frame = useCurrentFrame();
  const local = frame - enterAt;
  const u = width / 400;
  const height = width * (4 / 3);
  const enter = interpolate(local, [0, 32], [0, 1], {
    ...CLAMP,
    easing: EASE_SNAP,
  });
  const sway = Math.sin(Math.max(0, local) / 26) * 2;
  const shine = interpolate(local, [34, 64], [-30, 130], CLAMP);
  const foil = interpolate(
    local,
    [26, 38, 56, 74],
    [0.1, 0.42, 0.42, 0.18],
    CLAMP,
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective: 1100 * u,
        opacity: interpolate(local, [0, 10], [0, 1], CLAMP),
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 18 * u,
          border: `1px solid ${COLORS.accent}`,
          opacity: (1 - enter) * 0.3,
          translate: "-24px 0px",
          scale: 1.02,
        }}
      />
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 18 * u,
          background: `linear-gradient(135deg, ${COLORS.line}, ${COLORS.cyan} 28%, #F599AD 54%, #d8bd91 76%, ${COLORS.line})`,
          boxShadow:
            "0 24px 44px -20px rgba(26,23,20,.34), 0 4px 10px rgba(26,23,20,.08)",
          transform: `perspective(1100px) rotateY(${(1 - enter) * -78 + sway}deg) rotateX(${(1 - enter) * 12 - 2}deg) translateX(${(1 - enter) * 120}px) scale(${0.9 + enter * 0.1})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 1,
            borderRadius: 17 * u,
            overflow: "hidden",
            background: `linear-gradient(rgba(201,192,178,.18) 1px, transparent 1px) 0 0 / 100% ${24 * u}px,
              linear-gradient(90deg, rgba(201,192,178,.18) 1px, transparent 1px) 0 0 / ${24 * u}px 100%,
              ${COLORS.paper}`,
            border: "1px solid rgba(244,239,230,.85)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: `${52 * u}px ${14 * u}px ${94 * u}px`,
              overflow: "hidden",
              background: COLORS.paper,
            }}
          >
            <Img
              src={staticFile("avatar.png")}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: "100%",
                height: "100%",
                objectFit: "contain",
                transform: "translate(-50%, -50%)",
                mixBlendMode: "multiply",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: foil,
              mixBlendMode: "color",
              background: `repeating-linear-gradient(115deg, ${COLORS.cyan} 0%, #b8d6b4 12%, #e8c6a1 24%, #F599AD 36%, #c6c8ea 48%, ${COLORS.cyan} 60%)`,
              backgroundSize: "220% 220%",
              WebkitMaskImage: `radial-gradient(ellipse at ${shine}% 42%, #000 5%, rgba(0,0,0,.65) 35%, transparent 75%)`,
              maskImage: `radial-gradient(ellipse at ${shine}% 42%, #000 5%, rgba(0,0,0,.65) 35%, transparent 75%)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.15,
              mixBlendMode: "screen",
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,.60), rgba(255,255,255,.12) 22%, transparent 45%)",
            }}
          />
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                top: "-30%",
                bottom: "-30%",
                left: `${shine}%`,
                width: "38%",
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,.85), transparent)",
                rotate: "10deg",
                mixBlendMode: "screen",
                opacity: interpolate(
                  local,
                  [34, 40, 56, 66],
                  [0, 0.55, 0.55, 0],
                  CLAMP,
                ),
                filter: "blur(6px)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              inset: 10 * u,
              border: "1px solid rgba(26,23,20,.18)",
              borderRadius: 12 * u,
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 24 * u,
              left: 26 * u,
              right: 26 * u,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: MONO,
              fontSize: 12 * u,
              fontWeight: 500,
              letterSpacing: "0.1em",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7 * u,
                color: COLORS.accent,
              }}
            >
              <span
                style={{
                  width: 5 * u,
                  height: 5 * u,
                  borderRadius: "50%",
                  background: COLORS.accent,
                  opacity: 0.55 + Math.sin(Math.max(0, local) / 6) * 0.35,
                }}
              />
              AVAILABLE
            </span>
            <span style={{ color: COLORS.inkSoft }}>AVATAR / 01</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 24 * u,
              left: 26 * u,
              right: 26 * u,
              borderTop: `1px solid ${COLORS.line}`,
              paddingTop: 12 * u,
              fontFamily: MONO,
              fontSize: 12 * u,
              letterSpacing: "0.1em",
              lineHeight: 1.6,
              color: COLORS.muted,
            }}
          >
            <b
              style={{
                display: "block",
                marginBottom: 6 * u,
                fontFamily: SERIF,
                fontSize: 38 * u,
                fontWeight: 500,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: COLORS.ink,
              }}
            >
              Chasen
            </b>
            AI / AGENT CREATOR
            <br />
            N 23°08′ E 113°15′ · GUANGZHOU
          </div>
        </div>
      </div>
    </div>
  );
};
