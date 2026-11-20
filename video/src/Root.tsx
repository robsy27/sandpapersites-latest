import React from "react";
import { Composition } from "remotion";
import { Main, FPS, DURATION } from "./Main";

/**
 * Two cuts of one source. Every scene lays itself out from the frame's
 * own dimensions, so there is no second edit to keep in step — change a
 * price once and both renders carry it.
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Wide"
      component={Main}
      durationInFrames={DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Tall"
      component={Main}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
    />
  </>
);
