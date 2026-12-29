import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../theme';

interface BackdropProps {
  artFile?: string;
  hudTag?: string;
}

export const Backdrop: React.FC<BackdropProps> = ({
  artFile = 'brand/the-firmament.webp',
  hudTag = '13 <33 COVENANT // TD&R',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const bgScale = interpolate(frame, [0, durationInFrames], [1.05, 1.18]);
  const bgY = interpolate(frame, [0, durationInFrames], [-20, 20]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.bgDeep,
        overflow: 'hidden',
        fontFamily: "'Pretendard', Arial, sans-serif",
      }}
    >
      {/* Ambient artwork layer */}
      <Img
        src={staticFile(artFile)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.22,
          filter: 'saturate(1.1) blur(2px)',
          transform: `scale(${bgScale}) translateY(${bgY}px)`,
        }}
      />

      {/* Deep plum gradient veil */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 25% 20%, rgba(155, 108, 216, 0.26) 0%, rgba(27, 18, 29, 0.88) 55%, rgba(27, 18, 29, 0.96) 100%)',
        }}
      />

      {/* Fine blueprint grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(196, 168, 232, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(196, 168, 232, 0.055) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle scanlines */}
      <AbsoluteFill
        style={{
          background:
            'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.16) 0 1px, transparent 1px 4px)',
          pointerEvents: 'none',
        }}
      />

      {/* Top safe-zone HUD header */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 54,
          right: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${BRAND.purpleBorder}`,
          paddingBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: "'Fixedsys', monospace",
            fontSize: 22,
            letterSpacing: 3,
            color: BRAND.lavenderLight,
          }}
        >
          &#x271F; {hudTag}
        </span>
        <span
          style={{
            fontFamily: "'Fixedsys', monospace",
            fontSize: 20,
            letterSpacing: 2,
            color: BRAND.bgDeep,
            backgroundColor: BRAND.teal,
            padding: '4px 14px',
            borderRadius: '0 0 8px 8px',
            fontWeight: 700,
          }}
        >
          100% FREEWARE
        </span>
      </div>

      {/* Top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 6,
          width: `${progress * 100}%`,
          background: `linear-gradient(90deg, ${BRAND.purpleBorder}, ${BRAND.teal}, ${BRAND.gold})`,
        }}
      />
    </AbsoluteFill>
  );
};
