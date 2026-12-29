/**
 * ============================================================
 *  MAIN VIDEO CONFIG — THIS IS THE ONLY FILE MOST USERS EDIT!
 * ============================================================
 *
 *  1. Drop your photos (.jpg/.png/.webp), video clips (.mp4),
 *     or music (.mp3/.wav) into:  public/media/
 *  2. Update the text, colors, filenames, and durations below.
 *  3. Preview with 2-PREVIEW-STUDIO.bat
 *  4. Render with 3-RENDER-VIDEO.bat
 */

export interface SlideItem {
  id: string;
  durationSec: number;
  /** Filename inside public/ (e.g. 'media/photo1.jpg') */
  mediaFile: string;
  mediaType: 'image' | 'video';
  title: string;
  subtitle: string;
  tags: string[];
}

export const THEME = {
  brandTag: 'YOUR BRAND // VIDEO STUDIO',
  bgDeep: '#0f172a',
  bgSurface: '#1e293b',
  accent: '#38bdf8',
  accentSecondary: '#a78bfa',
  textLight: '#f8fafc',
  textMuted: '#cbd5e1',
  fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
  monoFamily: "'Consolas', 'Courier New', monospace",
};

export const INTRO = {
  durationSec: 3,
  kicker: 'NEW VIDEO DROP',
  lines: ['TURN IDEAS INTO', 'CLEAN SOCIAL', 'VIDEOS FAST'],
  subline: 'Swap your photos, clips, colors, and text inside src/videoConfig.ts — ready for 9:16, 1:1, and 16:9.',
};

export const SLIDES: SlideItem[] = [
  {
    id: 'slide-1',
    durationSec: 3.5,
    mediaFile: 'media/sample-slide-1.svg',
    mediaType: 'image',
    title: 'DROP IN YOUR MEDIA',
    subtitle: 'Use photos, screenshots, or short video clips from public/media/.',
    tags: ['Photos & Clips', 'Smooth Zoom', 'Zero Watermarks'],
  },
  {
    id: 'slide-2',
    durationSec: 3.5,
    mediaFile: 'media/sample-slide-2.svg',
    mediaType: 'image',
    title: 'ONE CONFIG, 3 FORMATS',
    subtitle: 'Render TikTok/Reels (9:16), Square (1:1), and YouTube (16:9) from the same edit.',
    tags: ['Vertical 9:16', 'Square 1:1', 'Landscape 16:9'],
  },
  {
    id: 'slide-3',
    durationSec: 3.5,
    mediaFile: 'media/sample-slide-3.svg',
    mediaType: 'image',
    title: 'ADD MUSIC & CAPTIONS',
    subtitle: 'Drop an MP3 in public/media/ or use 4-FFMPEG-QUICK-TOOLS.bat to cut and caption.',
    tags: ['Auto Fade-Out', 'SRT Captions', 'H.264 MP4'],
  },
];

export const OUTRO = {
  durationSec: 3.5,
  headline: 'READY TO PUBLISH',
  subline: 'Edit src/videoConfig.ts with your own message and link.',
  ctaText: 'FOLLOW FOR MORE',
  ctaUrl: 'YOURSITE.COM',
};

export const AUDIO = {
  /**
   * Leave empty ('') for a silent video.
   * Example: 'media/song.mp3' (file must exist inside public/media/)
   */
  musicFile: '',
  /** 0.0 (silent) to 1.0 (full volume). 0.25-0.45 is great under text/voice. */
  volume: 0.35,
  /** Smooth fade-out length at the end of the video, in seconds. */
  fadeOutSec: 2,
};

export const toFrames = (sec: number, fps: number): number => Math.max(1, Math.round(sec * fps));

export const getTotalFrames = (fps = 30): number => {
  const introFrames = toFrames(INTRO.durationSec, fps);
  const slideFrames = SLIDES.reduce((sum, s) => sum + toFrames(s.durationSec, fps), 0);
  const outroFrames = toFrames(OUTRO.durationSec, fps);
  return introFrames + slideFrames + outroFrames;
};
