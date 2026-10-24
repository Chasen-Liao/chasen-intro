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
import { AnimatedNumber } from "../components/AnimatedNumber";
import { PopLine } from "../components/KineticText";

type Post = {
  title: string;
  tag: string;
  date: string;
  views: number;
};

const POSTS: Post[] = [
  {
    title: "Pi 的 grep 正在往 Context 里塞垃圾",
    tag: "PI 实测",
    date: "2026.08",
    views: 234,
  },
  {
    title: "万字总结：成为 Agent 工程师的学习路线",
    tag: "AGENT 长文",
    date: "2026.10",
    views: 143,
  },
  {
    title: "从放弃 Claude Code 到用 Pi 搭自己的 Coding Harness",
    tag: "PI / HARNESS",
    date: "2026.08",
    views: 130,
  },
];

const PostRow: React.FC<{
  post: Post;
  index: number;
  start: number;
  unit: number;
  isPortrait: boolean;
}> = ({ post, index, start, unit, isPortrait }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [start, start + 14], [0, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  const barWidth = interpolate(frame, [start + 8, start + 34], [0, post.views / 234], {
    ...CLAMP,
    easing: EASE_OUT,
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 18 * unit,
        padding: `${18 * unit}px 0`,
        borderTop: `1px solid ${COLORS.line}`,
        opacity: progress,
        translate: `0px ${(1 - progress) * 18 * unit}px`,
      }}
    >
      <div
        style={{
          width: 30 * unit,
          paddingTop: 4 * unit,
          fontFamily: MONO,
          fontSize: 13 * unit,
          letterSpacing: "0.1em",
          color: COLORS.accent,
        }}
      >
        0{index + 1}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: SERIF_SC,
            fontSize: (isPortrait ? 27 : 33) * unit,
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          {post.title}
        </div>
        <div
          style={{
            marginTop: 7 * unit,
            fontFamily: MONO,
            fontSize: 11 * unit,
            letterSpacing: "0.14em",
            color: COLORS.muted,
          }}
        >
          {post.tag} · {post.date}
        </div>
        <div
          style={{
            marginTop: 12 * unit,
            height: 2,
            width: "100%",
            background: "rgba(201,192,178,.55)",
          }}
        >
          <div
            style={{
              width: `${barWidth * 100}%`,
              height: "100%",
              background: COLORS.accent,
            }}
          />
        </div>
      </div>

      <div
        style={{
          minWidth: 120 * unit,
          textAlign: "right",
          fontFamily: MONO,
          fontSize: (isPortrait ? 32 : 42) * unit,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: COLORS.accent,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <AnimatedNumber to={post.views} start={start + 10} suffix="K" />
      </div>
    </div>
  );
};

export const S5Posts: React.FC = () => {
  const { unit, isPortrait, padX, padTop, padBottom } = useResponsive();

  return (
    <SceneShell duration={240}>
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
        <Kicker index="04" text="SELECTED LOGS" start={2} />

        <div
          style={{
            marginTop: 22 * unit,
            fontFamily: SERIF_SC,
            fontSize: (isPortrait ? 52 : 60) * unit,
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
          }}
        >
          <PopLine segments={["被最多人看到的三篇。"]} start={10} stagger={0} />
        </div>

        <div
          style={{
            marginTop: 12 * unit,
            fontFamily: SANS_SC,
            fontSize: 22 * unit,
            color: COLORS.muted,
          }}
        >
          按 X 浏览数排序 · 2026
        </div>

        <div style={{ marginTop: 34 * unit }}>
          {POSTS.map((post, index) => (
            <PostRow
              key={post.title}
              post={post}
              index={index}
              start={26 + index * 18}
              unit={unit}
              isPortrait={isPortrait}
            />
          ))}
          <div style={{ height: 1, background: COLORS.line }} />
        </div>
      </div>
    </SceneShell>
  );
};
