import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {OUTRO, THEME} from '../videoConfig';

export const StarterEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const isPortrait = height > width;
  const isSquare = width === height;

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const ctaSpring = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 14, stiffness: 130}});

  const padding = isPortrait
    ? '160px 112px 240px 56px'
    : isSquare
    ? '110px 72px 80px 72px'
    : '100px 120px 80px 120px';

  return (
    <AbsoluteFill
      style={{
        padding,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 24,
        fontFamily: THEME.fontFamily,
      }}
    >
      <div
        style={{
          fontSize: isPortrait ? 84 : isSquare ? 68 : 88,
          fontWeight: 900,
          lineHeight: 1.0,
          letterSpacing: -1,
          color: THEME.textLight,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [32, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}px)`,
        }}
      >
        {OUTRO.headline}
      </div>

      <div
        style={{
          maxWidth: isPortrait ? 820 : 960,
          fontSize: isPortrait ? 30 : isSquare ? 26 : 30,
          lineHeight: 1.4,
          color: THEME.textMuted,
          opacity: enter,
        }}
      >
        {OUTRO.subline}
      </div>

      <div
        style={{
          marginTop: 12,
          padding: isPortrait ? '24px 44px' : '22px 48px',
          borderRadius: 18,
          background: `linear-gradient(135deg, ${THEME.accent}, ${THEME.accentSecondary})`,
          color: THEME.bgDeep,
          boxShadow: '0 22px 50px rgba(0, 0, 0, 0.45)',
          opacity: ctaSpring,
          transform: `scale(${interpolate(ctaSpring, [0, 1], [0.88, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })})`,
        }}
      >
        <div
          style={{
            fontFamily: THEME.monoFamily,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 2.5,
            marginBottom: 4,
          }}
        >
          {OUTRO.ctaText}
        </div>
        <div
          style={{
            fontSize: isPortrait ? 44 : isSquare ? 38 : 48,
            fontWeight: 900,
            letterSpacing: 1,
          }}
        >
          {OUTRO.ctaUrl}
        </div>
      </div>
    </AbsoluteFill>
  );
};
