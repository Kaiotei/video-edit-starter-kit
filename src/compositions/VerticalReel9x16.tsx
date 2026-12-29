import React from 'react';
import {AbsoluteFill, Series, useVideoConfig} from 'remotion';
import {StarterBackdrop} from '../components/StarterBackdrop';
import {StarterTitleCard} from '../components/StarterTitleCard';
import {StarterMediaSlide} from '../components/StarterMediaSlide';
import {StarterEndCard} from '../components/StarterEndCard';
import {MusicTrack} from '../components/MusicTrack';
import {INTRO, OUTRO, SLIDES, THEME, toFrames} from '../videoConfig';

const StarterReelContent: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: THEME.bgDeep}}>
      <StarterBackdrop />
      <MusicTrack />
      <Series>
        <Series.Sequence durationInFrames={toFrames(INTRO.durationSec, fps)}>
          <StarterTitleCard />
        </Series.Sequence>

        {SLIDES.map((slide, index) => (
          <Series.Sequence key={slide.id} durationInFrames={toFrames(slide.durationSec, fps)}>
            <StarterMediaSlide slide={slide} index={index} total={SLIDES.length} />
          </Series.Sequence>
        ))}

        <Series.Sequence durationInFrames={toFrames(OUTRO.durationSec, fps)}>
          <StarterEndCard />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

export const VerticalReel9x16: React.FC = () => <StarterReelContent />;
