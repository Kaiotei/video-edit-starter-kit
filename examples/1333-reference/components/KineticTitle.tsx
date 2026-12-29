import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../theme';

interface KineticTitleProps {
  kicker: string;
  lines: string[];
  subline: string;
}

export const KineticTitle: React.FC<KineticTitleProps> = ({kicker, lines, subline}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const kIn = spring({frame, fps, config: {damping: 14, stiffness: 140}});

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: '170px 96px 240px 58px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          alignSelf: 'flex-start',
          background: BRAND.teal,
          color: BRAND.bgDeep,
          fontFamily: "'Fixedsys', monospace",
          fontSize: 26,
          letterSpacing: 2.5,
          padding: '8px 20px',
          borderRadius: '0 0 12px 12px',
          fontWeight: 700,
          marginBottom: 28,
          opacity: kIn,
          transform: `translateY(${interpolate(kIn, [0, 1], [-24, 0])}px)`,
        }}
      >
        {kicker}
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
        {lines.map((line, i) => {
          const sp = spring({frame: Math.max(0, frame - i * 5), fps, config: {damping: 13, stiffness: 130}});
          const isAccent = i === lines.length - 1;
          return (
            <div
              key={line}
              style={{
                fontFamily: "'BebasNeue', sans-serif",
                fontSize: 118,
                lineHeight: 0.9,
                letterSpacing: 3,
                color: isAccent ? BRAND.lavenderLight : BRAND.textLight,
                textShadow: '0 6px 28px rgba(0,0,0,0.65)',
                opacity: sp,
                transform: `translateX(${interpolate(sp, [0, 1], [-55, 0])}px)`,
              }}
            >
              {line}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 34,
          padding: '18px 22px',
          background: 'rgba(50, 32, 54, 0.88)',
          border: `2px solid ${BRAND.purpleBorder}`,
          borderRadius: '0 0 18px 18px',
          fontFamily: "'Pretendard', 'Segoe UI', Arial, sans-serif",
          fontSize: 30,
          lineHeight: 1.4,
          color: BRAND.lavenderLight,
          opacity: spring({frame: Math.max(0, frame - 14), fps, config: {damping: 16}}),
        }}
      >
        {subline}
      </div>
    </div>
  );
};
