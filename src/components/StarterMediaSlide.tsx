import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {SlideItem, THEME} from '../videoConfig';

interface StarterMediaSlideProps {
  slide: SlideItem;
  index: number;
  total: number;
}

export const StarterMediaSlide: React.FC<StarterMediaSlideProps> = ({slide, index, total}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width, height} = useVideoConfig();

  const isPortrait = height > width;
  const isLandscape = width > height;

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const tagEnter = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 15, stiffness: 120}});
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(enter, [0, 1], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const mediaSrc = staticFile(slide.mediaFile);

  const mediaElement =
    slide.mediaType === 'video' ? (
      <OffthreadVideo
        src={mediaSrc}
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
    ) : (
      <Img
        src={mediaSrc}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
        }}
      />
    );

  const padding = isPortrait
    ? '140px 112px 240px 56px'
    : isLandscape
    ? '112px 84px 72px 84px'
    : '112px 68px 68px 68px';

  return (
    <AbsoluteFill
      style={{
        padding,
        display: 'flex',
        flexDirection: isLandscape ? 'row' : 'column',
        alignItems: isLandscape ? 'center' : 'stretch',
        justifyContent: 'center',
        gap: isLandscape ? 56 : 26,
        fontFamily: THEME.fontFamily,
      }}
    >
      {/* Text column */}
      <div
        style={{
          flex: isLandscape ? '0 0 42%' : '0 0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          opacity: enter,
          transform: `translateY(${translateY * 0.6}px)`,
        }}
      >
        <span
          style={{
            fontFamily: THEME.monoFamily,
            fontSize: 18,
            letterSpacing: 2.5,
            color: THEME.accent,
            fontWeight: 700,
          }}
        >
          SLIDE {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <div
          style={{
            fontSize: isPortrait ? 64 : isLandscape ? 66 : 54,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: -0.5,
            color: THEME.textLight,
            textShadow: '0 6px 24px rgba(0, 0, 0, 0.45)',
          }}
        >
          {slide.title}
        </div>

        <div
          style={{
            fontSize: isPortrait ? 28 : isLandscape ? 27 : 24,
            lineHeight: 1.4,
            color: THEME.textMuted,
          }}
        >
          {slide.subtitle}
        </div>

        {slide.tags.length > 0 && isLandscape ? (
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10, opacity: tagEnter}}>
            {slide.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  backgroundColor: THEME.bgSurface,
                  border: `1.5px solid ${THEME.accent}`,
                  color: THEME.textLight,
                  padding: '8px 16px',
                  borderRadius: 999,
                  fontSize: 19,
                  fontWeight: 600,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      {/* Media frame */}
      <div
        style={{
          flex: isLandscape ? '1 1 58%' : '0 0 auto',
          width: '100%',
          aspectRatio: isPortrait ? '4 / 3' : isLandscape ? '16 / 10' : '16 / 9',
          borderRadius: 22,
          overflow: 'hidden',
          border: `3px solid ${THEME.accentSecondary}`,
          backgroundColor: THEME.bgSurface,
          boxShadow: '0 28px 60px rgba(0, 0, 0, 0.52)',
          opacity: enter,
          transform: `translateY(${translateY}px) scale(${interpolate(enter, [0, 1], [0.94, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })})`,
        }}
      >
        {mediaElement}
      </div>

      {/* Tags below media for 9:16 and 1:1 */}
      {slide.tags.length > 0 && !isLandscape ? (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            opacity: tagEnter,
          }}
        >
          {slide.tags.map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: THEME.bgSurface,
                border: `1.5px solid ${THEME.accent}`,
                color: THEME.textLight,
                padding: isPortrait ? '10px 18px' : '8px 16px',
                borderRadius: 999,
                fontSize: isPortrait ? 22 : 19,
                fontWeight: 600,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
