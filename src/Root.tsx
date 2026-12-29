import React from 'react';
import {Composition} from 'remotion';
import {VerticalReel9x16} from './compositions/VerticalReel9x16';
import {SquarePromo1x1} from './compositions/SquarePromo1x1';
import {LandscapeVideo16x9} from './compositions/LandscapeVideo16x9';
import {getTotalFrames} from './videoConfig';

const FPS = 30;
const TOTAL_FRAMES = getTotalFrames(FPS);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VerticalReel9x16"
        component={VerticalReel9x16}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="SquarePromo1x1"
        component={SquarePromo1x1}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1080}
      />
      <Composition
        id="LandscapeVideo16x9"
        component={LandscapeVideo16x9}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
