import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, EASE_OUT, EASE_SNAP } from "../theme";

const tokenize = (text: string): string[] => {
  return text.match(/[一-鿿]|[A-Za-z0-9][A-Za-z0-9'’._/+:-]*|\s+|./gu) ?? [];
};

type TypeLineProps = {
  text: string;
  start?: number;
  /** Characters per second. */
  cps?: number;
  exitAt?: number;
  caret?: boolean;
  style?: React.CSSProperties;
};

/**
 * Character-by-character reveal that keeps latin words intact for line
 * breaking while still typing them out one character at a time.
 */
export const TypeLine: React.FC<TypeLineProps> = ({
  text,
  start = 0,
  cps = 18,
  exitAt,
  caret = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = fps / cps;
  const tokens = tokenize(text);
  const totalChars = Array.from(text).length;
  const typingEnd = start + totalChars * step;
  const out = exitAt
    ? interpolate(frame, [exitAt, exitAt + 10], [1, 0], CLAMP)
    : 1;
  const caretVisible =
    frame >= start &&
    frame < typingEnd + fps * 0.5 &&
    (frame < typingEnd || Math.floor(frame / (fps * 0.4)) % 2 === 0);

  let cursor = 0;

  return (
    <span style={{ ...style, opacity: out, display: "inline-block" }}>
      {tokens.map((token, tokenIndex) => {
        const tokenStart = cursor;
        cursor += Array.from(token).length;

        if (/^\s+$/.test(token)) {
          return (
            <span key={`space-${tokenIndex}`} style={{ whiteSpace: "pre" }}>
              {token}
            </span>
          );
        }

        return (
          <span
            key={`token-${tokenIndex}`}
            style={{ display: "inline-block", whiteSpace: "nowrap" }}
          >
            {Array.from(token).map((char, charIndex) => {
              const t0 = start + (tokenStart + charIndex) * step;
              const progress = interpolate(frame, [t0, t0 + 3], [0, 1], {
                ...CLAMP,
                easing: EASE_OUT,
              });
              return (
                <span
                  key={`char-${charIndex}`}
                  style={{
                    display: "inline-block",
                    opacity: progress,
                    translate: `0px ${(1 - progress) * 12}px`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
      {caret ? (
        <span
          style={{
            display: "inline-block",
            width: "0.08em",
            height: "0.86em",
            marginLeft: "0.08em",
            translate: "0 0.08em",
            background: "currentColor",
            opacity: caretVisible ? 0.9 : 0,
          }}
        />
      ) : null}
    </span>
  );
};

type PopLineProps = {
  segments: string[];
  start?: number;
  stagger?: number;
  exitAt?: number;
  style?: React.CSSProperties;
  gap?: number;
};

/** Phrase-by-phrase pop with a short blur, used for headlines. */
export const PopLine: React.FC<PopLineProps> = ({
  segments,
  start = 0,
  stagger = 7,
  exitAt,
  style,
  gap = 0,
}) => {
  const frame = useCurrentFrame();
  const out = exitAt
    ? interpolate(frame, [exitAt, exitAt + 10], [1, 0], CLAMP)
    : 1;

  return (
    <span style={{ ...style, opacity: out, display: "inline-flex", gap }}>
      {segments.map((segment, index) => {
        const t0 = start + index * stagger;
        const progress = interpolate(frame, [t0, t0 + 11], [0, 1], {
          ...CLAMP,
          easing: EASE_SNAP,
        });
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              opacity: progress,
              translate: `0px ${(1 - progress) * 30}px`,
              scale: 0.96 + progress * 0.04,
              filter: `blur(${(1 - progress) * 8}px)`,
            }}
          >
            {segment}
          </span>
        );
      })}
    </span>
  );
};

type FadeUpProps = {
  children: React.ReactNode;
  start?: number;
  duration?: number;
  exitAt?: number;
  distance?: number;
  style?: React.CSSProperties;
};

export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  start = 0,
  duration = 14,
  exitAt,
  distance = 20,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [start, start + duration], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  const out = exitAt
    ? interpolate(frame, [exitAt, exitAt + 10], [1, 0], CLAMP)
    : 1;

  return (
    <div
      style={{
        ...style,
        opacity: progress * out,
        translate: `0px ${(1 - progress) * distance}px`,
      }}
    >
      {children}
    </div>
  );
};
