import React from 'react';
import {Audio, interpolate, staticFile, useVideoConfig} from 'remotion';
import {AUDIO} from '../videoConfig';

export const MusicTrack: React.FC = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const track = AUDIO.musicFile.trim();
  if (!track) {
    return null;
  }

  const fadeInFrames = Math.max(1, Math.round(0.5 * fps));
  const fadeOutFrames = Math.max(1, Math.round(AUDIO.fadeOutSec * fps));
  const fadeOutStart = Math.max(0, durationInFrames - fadeOutFrames);

  return (
    <Audio
      src={staticFile(track)}
      volume={(f) => {
        const fadeIn = interpolate(f, [0, fadeInFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const fadeOut = interpolate(f, [fadeOutStart, durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return AUDIO.volume * fadeIn * fadeOut;
      }}
    />
  );
};
