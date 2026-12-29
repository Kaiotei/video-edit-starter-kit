import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../videoConfig';

interface StarterBackdropProps {
  hudLabel?: string;
}

export const StarterBackdrop: React.FC<StarterBackdropProps> = ({hudLabel = THEME.brandTag}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();

  const isPortrait = height > width;
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glowShift = interpolate(frame, [0, durationInFrames], [18, 42], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const padX = isPortrait ? 56 : 72;
  const topY = isPortrait ? 64 : 44;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bgDeep,
        overflow: 'hidden',
        fontFamily: THEME.fontFamily,
      }}
    >
      {/* Animated gradient atmosphere */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${glowShift}% 22%, rgba(56, 189, 248, 0.22) 0%, rgba(167, 139, 250, 0.14) 34%, ${THEME.bgDeep} 74%)`,
        }}
      />

      {/* Subtle blueprint grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(248, 250, 252, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(248, 250, 252, 0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Top safe-zone HUD label */}
      <div
        style={{
          position: 'absolute',
          top: topY,
          left: padX,
          right: isPortrait ? 112 : padX,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(148, 163, 184, 0.28)',
          paddingBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: THEME.monoFamily,
            fontSize: isPortrait ? 20 : 18,
            letterSpacing: 2.5,
            color: THEME.textMuted,
          }}
        >
          {hudLabel}
        </span>
        <span
          style={{
            fontFamily: THEME.monoFamily,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: THEME.bgDeep,
            backgroundColor: THEME.accent,
            padding: '4px 12px',
            borderRadius: 6,
          }}
        >
          HD 30FPS
        </span>
      </div>

      {/* Top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 6,
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${THEME.accent}, ${THEME.accentSecondary})`,
        }}
      />
    </AbsoluteFill>
  );
};
