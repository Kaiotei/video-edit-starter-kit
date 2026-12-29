import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {BrandFonts} from '../components/BrandFonts';
import {Backdrop} from '../components/Backdrop';
import {KineticTitle} from '../components/KineticTitle';
import {DeviceFrame} from '../components/DeviceFrame';
import {EndSlate} from '../components/EndSlate';
import {BRAND} from '../theme';

const SCENES = [
  {
    dur: 90,
    art: 'brand/browser.webp',
    hud: '1333 TD&R // RADIO EXPLORER',
    title: '1333 TD&R HUB',
    sub: '13 Ownable Local Apps + 10 Freeware Browser Tools tuned on one FM dial.',
    desk: 'captures/tdr-desktop.png',
    mob: 'captures/tdr-mobile.png',
    badges: ['FM App Radio', '23 Live Apps', 'Zero Trackers'],
  },
  {
    dur: 85,
    art: 'brand/fallen.webp',
    hud: 'TOOL 01 // PIXEL STUDIO',
    title: 'PIXEL STUDIO V2',
    sub: 'Color grading, live Before/After wipe, multi-layer stickers, crop & 30-step Undo.',
    desk: 'captures/pixel-studio-layers.png',
    mob: 'captures/pixel-studio-mobile.png',
    badges: ['Layers & Stickers', 'Before/After Wipe', 'PNG & JPG Export'],
  },
  {
    dur: 80,
    art: 'brand/lofi-1.webp',
    hud: 'TOOL 02 // BEAT & SYNTH STUDIO',
    title: 'BEAT & SYNTH STUDIO',
    sub: '16-step Web Audio drum sequencer, synth keys, Anime presets & .WAV export.',
    desk: 'captures/beat-synth-desktop.png',
    mob: 'captures/beat-synth-mobile.png',
    badges: ['16-Step Matrix', 'Live Oscilloscope', '16-Bit .WAV Export'],
  },
  {
    dur: 80,
    art: 'brand/salvation.webp',
    hud: 'TOOL 03 // SACRED POSTER STUDIO',
    title: 'VERSE POSTER STUDIO',
    sub: 'Search all 66 books of Scripture & design wallpapers over 1333 gallery art.',
    desk: 'captures/verse-poster-desktop.png',
    mob: 'captures/verse-poster-mobile.png',
    badges: ['Full BBE Search', '9:16 + 16:9', 'Sacred Emblems'],
  },
  {
    dur: 75,
    art: 'brand/glitchy-kneel.webp',
    hud: 'TOOL 04 // SPRITE ANIMATOR',
    title: 'SPRITE ANIMATOR',
    sub: 'Mirror symmetry pixel art, Onion Skin frames, Undo/Redo & Sprite Sheets.',
    desk: 'captures/sprite-animator-desktop.png',
    mob: 'captures/sprite-animator-mobile.png',
    badges: ['Mirror Draw', 'Onion Skin', '16x PNG Sheet'],
  },
  {
    dur: 75,
    art: 'brand/crt-girl.webp',
    hud: 'TOOL 05 // DITHER & ASCII LAB',
    title: 'DITHER & ASCII LAB',
    sub: 'Floyd-Steinberg, Atkinson Mac, GameBoy palettes & Unicode Braille art.',
    desk: 'captures/dither-lab-desktop.png',
    mob: 'captures/dither-lab-mobile.png',
    badges: ['Bayer & Mac Dither', 'Braille & ASCII', 'Instant Copy'],
  },
  {
    dur: 70,
    art: 'brand/alpine-lake.webp',
    hud: 'TOOL 06 // NATURE SANCTUARY',
    title: 'NATURE SANCTUARY',
    sub: 'Procedural rain, wind, campfire & prayer timer alongside daily verses.',
    desk: 'captures/nature-sanctuary-desktop.png',
    mob: 'captures/nature-sanctuary-mobile.png',
    badges: ['Pure Web Audio', 'Prayer Timer', 'Zero Ads'],
  },
  {
    dur: 70,
    art: 'brand/ar-girl.webp',
    hud: 'TOOL 07 // AI PROMPT ARCHITECT',
    title: 'AI PROMPT LAB',
    sub: 'Visual illustration lexicon, 90s OVA anime tags & prompt recipe builder.',
    desk: 'captures/prompt-lab-desktop.png',
    mob: 'captures/prompt-lab-mobile.png',
    badges: ['Visual Lexicon', 'JSON Export', 'Preset Recipes'],
  },
  {
    dur: 70,
    art: 'brand/to-the-father.webp',
    hud: 'TOOL 08 // PALETTE & CONTRAST LAB',
    title: 'COLOR PALETTE LAB',
    sub: 'Extract 6 vivid hues from artwork, generate harmonies & verify WCAG contrast ratios.',
    desk: 'captures/palette-lab-desktop.png',
    mob: 'captures/palette-lab-mobile.png',
    badges: ['WCAG AA/AAA', 'Color Harmonies', 'CSS Export'],
  },
  {
    dur: 70,
    art: 'brand/horned-owl.webp',
    hud: 'TOOL 09 // 88X31 BLINKIE FORGE',
    title: '88X31 & BLINKIE FORGE',
    sub: 'Design indie-web Neocities buttons & blinkies with ready HTML snippets.',
    desk: 'captures/button-forge-desktop.png',
    mob: 'captures/button-forge-mobile.png',
    badges: ['88x31 & 200x40', 'Pixel Fonts', 'PNG + HTML'],
  },
  {
    dur: 70,
    art: 'brand/rockstar.webp',
    hud: 'TOOL 10 // MIX CONVERTER',
    title: 'YT MIX CONVERTER',
    sub: 'Turn temporary YouTube Mix URLs into shareable playlists & QR codes.',
    desk: 'captures/mix-converter-desktop.png',
    mob: 'captures/mix-converter-mobile.png',
    badges: ['Permanent URLs', 'QR Generator', 'Instant Export'],
  },
];

export const MasterHypeReel: React.FC = () => {
  // Total frames = 90 (hook) + 835 (11 scenes) + 155 (end slate) = 1080 frames (36s @ 30fps)
  return (
    <AbsoluteFill style={{backgroundColor: BRAND.bgDeep, fontFamily: "'Pretendard', 'Segoe UI', Arial, sans-serif"}}>
      <BrandFonts />
      <Backdrop artFile="brand/the-firmament.webp" hudTag="13 <33 COVENANT // FREEWARE DROP" />
      <Series>
        <Series.Sequence durationInFrames={90}>
          <KineticTitle
            kicker="NEW RELEASE // ZERO PAYWALLS"
            lines={['10 FREEWARE', 'CREATIVE APPS', 'IN YOUR BROWSER']}
            subline="No subscriptions. No accounts. Photo editing, beats, pixel art, faith & indie web tools inside 1333 TD&R."
          />
        </Series.Sequence>

        {SCENES.map((s) => (
          <Series.Sequence key={s.title} durationInFrames={s.dur}>
            <Backdrop artFile={s.art} hudTag={s.hud} />
            <DeviceFrame
              desktopSrc={s.desk}
              mobileSrc={s.mob}
              title={s.title}
              subtitle={s.sub}
              badges={s.badges}
            />
          </Series.Sequence>
        ))}

        <Series.Sequence durationInFrames={155}>
          <Backdrop artFile="brand/the-firmament.webp" hudTag="13 <33 COVENANT // 4 DEPARTMENTS" />
          <EndSlate
            headline="EXPLORE ALL 4 DEPARTMENTS NOW"
            ctaUrl="1333COVENANT.COM/TDR"
            showDepartments
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
