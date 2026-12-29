import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {INTRO, THEME} from '../videoConfig';

export const StarterTitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const isPortrait = height > width;
  const isSquare = width === height;

  const kickerSpring = spring({frame, fps, config: {damping: 14, stiffness: 140}});
  const subSpring = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 16, stiffness: 110}});

  const padding = isPortrait
    ? '170px 112px 240px 56px'
    : isSquare
    ? '120px 72px 84px 72px'
    : '110px 120px 80px 120px';

  const titleSize = isPortrait ? 104 : isSquare ? 82 : 96;
  const subSize = isPortrait ? 30 : isSquare ? 26 : 30;

  return (
    <AbsoluteFill
      style={{
        padding,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        fontFamily: THEME.fontFamily,
      }}
    >
      <div
        style={{
          alignSelf: 'flex-start',
          backgroundColor: THEME.accent,
          color: THEME.bgDeep,
          fontFamily: THEME.monoFamily,
          fontSize: isPortrait ? 22 : 20,
          fontWeight: 700,
          letterSpacing: 2.5,
          padding: '8px 18px',
          borderRadius: 8,
          marginBottom: 28,
          opacity: kickerSpring,
          transform: `translateY(${interpolate(kickerSpring, [0, 1], [-24, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}px)`,
        }}
      >
        {INTRO.kicker}
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
        {INTRO.lines.map((line, i) => {
          const lineSpring = spring({
            frame: Math.max(0, frame - i * 5),
            fps,
            config: {damping: 14, stiffness: 130},
          });
          const isAccent = i === INTRO.lines.length - 1;
          return (
            <div
              key={line}
              style={{
                fontSize: titleSize,
                fontWeight: 900,
                lineHeight: 0.96,
                letterSpacing: -1,
                color: isAccent ? THEME.accent : THEME.textLight,
                textShadow: '0 8px 28px rgba(0, 0, 0, 0.45)',
                opacity: lineSpring,
                transform: `translateX(${interpolate(lineSpring, [0, 1], [-48, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}px)`,
              }}
            >
              {line}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 32,
          maxWidth: isPortrait ? '100%' : 1100,
          padding: '20px 24px',
          backgroundColor: 'rgba(30, 41, 59, 0.88)',
          border: `2px solid ${THEME.accentSecondary}`,
          borderRadius: 14,
          color: THEME.textMuted,
          fontSize: subSize,
          lineHeight: 1.4,
          opacity: subSpring,
          transform: `translateY(${interpolate(subSpring, [0, 1], [20, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}px)`,
        }}
      >
        {INTRO.subline}
      </div>
    </AbsoluteFill>
  );
};
