import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { loadFonts } from "./theme";
import {
  SceneLogo,
  SceneProblem,
  SceneService,
  SceneWork,
  SceneUsp,
  ScenePrice,
  SceneCta,
} from "./parts";

export const FPS = 30;
export const DURATION = 45 * FPS; // 1350 frames

/**
 * The running order.
 *
 * The music is "Spring Thaw" by Asher Fulero, but not from the top: the
 * track opens 22 dB down and builds, so `public/music-spring-thaw.mp3`
 * is a 46-second window cut from 1:48.3 where it has settled, loudness
 * normalised to -16 LUFS. That window measures 114.84 BPM, and the trim
 * point was nudged by 0.315s so that beat one lands on frame zero.
 *
 * A bar is therefore 2.0899s, and every scene change below sits a whole
 * number of bars from the top. Change the track and all of this — the
 * window, the tempo, the phase, the grid — has to be measured again.
 */
const BAR = (4 * 60) / 114.84; // 2.0899s
const AT = (bars: number) => bars * BAR;

const RUN: { at: number; len: number; el: React.ReactNode }[] = [
  { at: AT(0), len: BAR * 2, el: <SceneLogo /> }, //              0:00.0
  { at: AT(2), len: BAR * 3, el: <SceneProblem /> }, //           0:04.2
  { at: AT(5), len: BAR * 2, el: <SceneService index={0} /> }, // 0:10.4
  { at: AT(7), len: BAR * 2, el: <SceneService index={1} /> }, // 0:14.6
  { at: AT(9), len: BAR * 2, el: <SceneService index={2} /> }, // 0:18.8
  { at: AT(11), len: BAR * 3, el: <SceneWork /> }, //             0:23.0
  { at: AT(14), len: BAR * 2, el: <SceneUsp /> }, //              0:29.3
  { at: AT(16), len: BAR * 2, el: <ScenePrice /> }, //            0:33.4
  { at: AT(18), len: 45 - AT(18), el: <SceneCta /> }, //          0:37.6
];

/** Scene starts, in frames — also where the transition sounds sit. */
const CUTS = RUN.slice(1).map((s) => Math.round(s.at * FPS));

/**
 * Dissolve across about a third of a beat. Longer, and the cut smears
 * across the bar line and loses the thing that makes it feel timed.
 */
const FADE = Math.round(0.16 * FPS);

const Transition: React.FC<{ children: React.ReactNode; first: boolean }> = ({ children, first }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, FADE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, FADE * 2], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{ opacity: first ? 1 : opacity, transform: first ? undefined : `translateY(${y}px)` }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Music. Up over the first half second, down across the last two. */
const Bed: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const volume = interpolate(
    frame,
    [0, FPS * 0.5, durationInFrames - FPS * 2, durationInFrames],
    [0, 0.85, 0.85, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <Audio src={staticFile("music-spring-thaw.mp3")} volume={volume} />;
};

/**
 * Sound design: a soft whoosh under every scene change, and a tick where
 * the headline lands. Both synthesised rather than licensed, and both
 * well under the music — this is the layer nobody names and everybody
 * notices the absence of.
 */
const Sfx: React.FC = () => (
  <>
    {CUTS.map((f) => (
      <Sequence key={`w${f}`} from={f - 4} durationInFrames={16} layout="none">
        <Audio src={staticFile("sfx-whoosh.wav")} volume={0.26} />
      </Sequence>
    ))}
    {CUTS.map((f) => (
      <Sequence key={`t${f}`} from={f + 9} durationInFrames={6} layout="none">
        <Audio src={staticFile("sfx-tick.wav")} volume={0.18} />
      </Sequence>
    ))}
  </>
);

export const Main: React.FC = () => {
  loadFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: "#060f1f" }}>
      <Bed />
      <Sfx />
      {RUN.map((s, i) => (
        <Sequence
          key={i}
          from={Math.round(s.at * FPS)}
          durationInFrames={Math.round(s.len * FPS) + (i === RUN.length - 1 ? 0 : FADE)}
          layout="none"
        >
          <Transition first={i === 0}>{s.el}</Transition>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
