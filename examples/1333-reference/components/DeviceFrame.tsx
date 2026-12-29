import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../theme';

interface DeviceFrameProps {
  desktopSrc: string;
  mobileSrc?: string;
  title: string;
  subtitle: string;
  badges?: string[];
  accentColor?: string;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  desktopSrc,
  mobileSrc,
  title,
  subtitle,
  badges = [],
  accentColor = BRAND.teal,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const mobileEnter = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 14, stiffness: 130}});

  const yOffset = interpolate(enter, [0, 1], [65, 0]);
  const scaleDesktop = interpolate(enter, [0, 1], [0.92, 1]);
  const panScale = interpolate(frame, [0, durationInFrames], [1.0, 1.05]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 138,
        left: 52,
        right: 98,
        bottom: 215,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      {/* Headline block */}
      <div
        style={{
          opacity: enter,
          transform: `translateY(${yOffset * 0.45}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "'BebasNeue', sans-serif",
            fontSize: 78,
            lineHeight: 0.94,
            letterSpacing: 3,
            color: BRAND.textLight,
            textShadow: '0 4px 22px rgba(0,0,0,0.65)',
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: "'Pretendard', 'Segoe UI', Arial, sans-serif",
            fontSize: 27,
            lineHeight: 1.32,
            color: BRAND.lavenderLight,
            fontWeight: 600,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Layered desktop window + floating phone screen */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          opacity: enter,
          transform: `translateY(${yOffset}px) scale(${scaleDesktop})`,
        }}
      >
        {/* Desktop Window Frame */}
        <div
          style={{
            width: '100%',
            background: BRAND.bgSurface,
            border: `3px solid ${BRAND.purpleBorder}`,
            borderRadius: '18px 18px 26px 26px',
            overflow: 'hidden',
            boxShadow: `0 28px 65px ${BRAND.shadow}, 0 0 0 1px rgba(224,204,248,0.22)`,
          }}
        >
          <div
            style={{
              height: 40,
              background: `linear-gradient(90deg, ${BRAND.bgSurface}, ${BRAND.bgMid})`,
              borderBottom: `2px solid ${BRAND.purpleBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
            }}
          >
            <span
              style={{
                fontFamily: "'Fixedsys', monospace",
                fontSize: 18,
                color: BRAND.lavenderLight,
                letterSpacing: 1.5,
              }}
            >
              1333covenant.com
            </span>
            <span
              style={{
                fontFamily: "'Fixedsys', monospace",
                fontSize: 16,
                color: accentColor,
              }}
            >
              [ LIVE BROWSER APP ]
            </span>
          </div>
          <div style={{width: '100%', aspectRatio: '16 / 10', overflow: 'hidden', background: '#110a13'}}>
            <Img
              src={staticFile(desktopSrc)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                transform: `scale(${panScale})`,
              }}
            />
          </div>
        </div>

        {/* Overlapping Mobile Phone Frame */}
        {mobileSrc ? (
          <div
            style={{
              position: 'absolute',
              right: -10,
              bottom: -44,
              width: 280,
              background: '#140c16',
              border: `3px solid ${accentColor}`,
              borderRadius: 28,
              padding: 8,
              boxShadow: '0 24px 48px rgba(0,0,0,0.78)',
              opacity: mobileEnter,
              transform: `translateY(${interpolate(mobileEnter, [0, 1], [50, 0])}px)`,
            }}
          >
            <div style={{width: '100%', aspectRatio: '9 / 17.5', borderRadius: 20, overflow: 'hidden'}}>
              <Img
                src={staticFile(mobileSrc)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
            </div>
          </div>
        ) : null}
      </div>

      {/* Flat-top round-bottom feature chips */}
      {badges.length > 0 ? (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            marginTop: mobileSrc ? 28 : 8,
            maxWidth: mobileSrc ? 640 : '100%',
            opacity: mobileEnter,
          }}
        >
          {badges.map((b) => (
            <span
              key={b}
              style={{
                background: `linear-gradient(180deg, ${BRAND.bgSurface}, ${BRAND.bgDeep})`,
                border: `2px solid ${BRAND.purpleBorder}`,
                borderTopColor: BRAND.lavenderLight,
                borderRadius: '0 0 12px 12px',
                color: BRAND.lavenderLight,
                padding: '9px 18px',
                fontFamily: "'Fixedsys', monospace",
                fontSize: 21,
                letterSpacing: 1,
              }}
            >
              &#x2726; {b}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
};
