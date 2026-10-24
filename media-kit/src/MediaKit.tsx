import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { CLAMP, COLORS } from "./theme";
import { SCENES, TOTAL_FRAMES } from "./timing";
import {
  BlueprintGrid,
  CornerTraces,
  CutSweep,
  Grain,
} from "./components/Decor";
import { BottomTimeline, TopChrome } from "./components/Chrome";
import { S1Boot } from "./scenes/S1Boot";
import { S2Thesis } from "./scenes/S2Thesis";
import { S3Stats } from "./scenes/S3Stats";
import { S4Pillars } from "./scenes/S4Pillars";
import { S5Posts } from "./scenes/S5Posts";
import { S6Follow } from "./scenes/S6Follow";
import { S7Collab } from "./scenes/S7Collab";
import { S8Contact } from "./scenes/S8Contact";

const SEQUENCES: Array<{
  id: string;
  name: string;
  from: number;
  duration: number;
  Component: React.FC;
}> = [
  { id: SCENES[0].id, name: "01 Boot", from: SCENES[0].from, duration: SCENES[0].duration, Component: S1Boot },
  { id: SCENES[1].id, name: "02 Thesis", from: SCENES[1].from, duration: SCENES[1].duration, Component: S2Thesis },
  { id: SCENES[2].id, name: "03 Reach", from: SCENES[2].from, duration: SCENES[2].duration, Component: S3Stats },
  { id: SCENES[3].id, name: "04 Content", from: SCENES[3].from, duration: SCENES[3].duration, Component: S4Pillars },
  { id: SCENES[4].id, name: "05 Selected", from: SCENES[4].from, duration: SCENES[4].duration, Component: S5Posts },
  { id: SCENES[5].id, name: "06 Follow", from: SCENES[5].from, duration: SCENES[5].duration, Component: S6Follow },
  { id: SCENES[6].id, name: "07 Collab", from: SCENES[6].from, duration: SCENES[6].duration, Component: S7Collab },
  { id: SCENES[7].id, name: "08 Contact", from: SCENES[7].from, duration: SCENES[7].duration, Component: S8Contact },
];

export const MediaKit: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper }}>
      <BlueprintGrid />
      <CornerTraces />

      {SEQUENCES.map(({ id, name, from, duration, Component }) => (
        <Sequence
          key={id}
          name={name}
          from={from}
          durationInFrames={duration}
          premountFor={30}
        >
          <Component />
        </Sequence>
      ))}

      <CutSweep />
      <TopChrome />
      <BottomTimeline />
      <Grain />

      <Audio
        src={staticFile("music.mp3")}
        volume={(frame) =>
          interpolate(
            frame,
            [0, 45, TOTAL_FRAMES - 90, TOTAL_FRAMES],
            [0, 0.5, 0.5, 0],
            CLAMP,
          )
        }
      />
    </AbsoluteFill>
  );
};
