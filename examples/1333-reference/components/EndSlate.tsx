import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../theme';

interface EndSlateProps {
  headline?: string;
  ctaUrl?: string;
  showDepartments?: boolean;
}

const DEPTS = [
  {name: 'FAITH', sub: 'Exploration & Adherence'},
  {name: 'ART', sub: 'Creation & Study'},
  {name: 'TD&R', sub: 'Tech Dev & Research'},
  {name: 'E&R', sub: 'Education & Research'},
];

export const EndSlate: React.FC<EndSlateProps> = ({
  headline = 'BUILD EVERYTHING FREE IN YOUR BROWSER',
  ctaUrl = '1333COVENANT.COM/TDR',
  showDepartments = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 120}});

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: '165px 96px 245px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      <div
        style={{
          fontFamily: "'BebasNeue', sans-serif",
          fontSize: 88,
          lineHeight: 0.94,
          letterSpacing: 3,
          color: BRAND.textLight,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [35, 0])}px)`,
        }}
      >
        {headline}
      </div>

      {showDepartments ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 14,
          }}
        >
          {DEPTS.map((d, i) => {
            const sp = spring({frame: Math.max(0, frame - i * 4), fps, config: {damping: 15}});
            return (
              <div
                key={d.name}
                style={{
                  background: `linear-gradient(180deg, ${BRAND.bgSurface}, ${BRAND.bgDeep})`,
                  border: `2px solid ${BRAND.purpleBorder}`,
                  borderTopColor: BRAND.lavenderLight,
                  borderRadius: '0 0 16px 16px',
                  padding: '16px 18px',
                  opacity: sp,
                  transform: `scale(${interpolate(sp, [0, 1], [0.9, 1])})`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'BebasNeue', sans-serif",
                    fontSize: 40,
                    letterSpacing: 2,
                    color: BRAND.teal,
                  }}
                >
                  &#x271F; {d.name}
                </div>
                <div style={{fontFamily: "'Pretendard', 'Segoe UI', Arial, sans-serif", fontSize: 22, color: BRAND.lavenderLight}}>{d.sub}</div>
              </div>
            );
          })}
        </div>
      ) : null}

      <div
        style={{
          marginTop: 12,
          padding: '22px 26px',
          background: `linear-gradient(180deg, ${BRAND.lavenderLight}, ${BRAND.lavenderMid})`,
          border: `3px solid ${BRAND.textLight}`,
          borderRadius: '0 0 18px 18px',
          textAlign: 'center',
          opacity: spring({frame: Math.max(0, frame - 12), fps, config: {damping: 14}}),
        }}
      >
        <div
          style={{
            fontFamily: "'Fixedsys', monospace",
            fontSize: 20,
            color: BRAND.bgSurface,
            letterSpacing: 2,
            marginBottom: 4,
          }}
        >
          ZERO SIGNUPS // ZERO SUBSCRIPTIONS // LINK IN BIO
        </div>
        <div
          style={{
            fontFamily: "'BebasNeue', sans-serif",
            fontSize: 56,
            letterSpacing: 3,
            color: BRAND.bgDeep,
          }}
        >
          {ctaUrl}
        </div>
      </div>
    </div>
  );
};
