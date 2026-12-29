import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {BrandFonts} from '../components/BrandFonts';
import {RetroBackdrop} from '../components/RetroBackdrop';
import {RetroSquareIntro} from '../components/RetroSquareIntro';
import {RetroSquareWindow} from '../components/RetroSquareWindow';
import {RetroSquareOutro} from '../components/RetroSquareOutro';
import {BRAND} from '../theme';

const SCENES = [
  {
    dur: 85,
    art: 'brand/retro/into-the-world.webp',
    hud: '1333 TD&R // RADIO EXPLORER',
    exe: 'TDR_HUB.EXE',
    title: '1333 TD&R RADIO HUB',
    sub: '13 Ownable Local Apps + 10 Freeware Browser Tools tuned on one FM dial.',
    desk: 'captures/tdr-desktop.png',
    mob: 'captures/tdr-mobile.png',
    badges: ['FM App Radio', '23 Live Apps', 'Zero Trackers'],
    crest: 'brand/retro/chrome-1333.png',
    corner: 'brand/retro/holo-angel.png',
    accent: 'brand/retro/angel-sparkle.png',
  },
  {
    dur: 85,
    art: 'brand/fallen.webp',
    hud: 'TOOL 01 // PIXEL STUDIO V2',
    exe: 'PIXEL_STUDIO.EXE',
    title: 'PIXEL STUDIO V2',
    sub: 'Color grading, live Before/After wipe, multi-layer stickers, crop & 30-step Undo.',
    desk: 'captures/pixel-studio-layers.png',
    mob: 'captures/pixel-studio-mobile.png',
    badges: ['Layers & Stickers', 'Before/After Wipe', 'PNG & JPG Export'],
    crest: 'brand/retro/purple-aero-1333.png',
    corner: 'brand/retro/cross-purp.png',
    accent: 'brand/retro/heart-wings.png',
  },
  {
    dur: 80,
    art: 'brand/lofi-1.webp',
    hud: 'TOOL 02 // BEAT & SYNTH STUDIO',
    exe: 'BEAT_SYNTH.EXE',
    title: 'BEAT & SYNTH STUDIO',
    sub: '16-step Web Audio drum sequencer, synth keys, Anime presets & 16-bit .WAV export.',
    desk: 'captures/beat-synth-desktop.png',
    mob: 'captures/beat-synth-mobile.png',
    badges: ['16-Step Matrix', 'Live Oscilloscope', '.WAV Export'],
    crest: 'brand/retro/purple-aero-1333.png',
    corner: 'brand/retro/angel-sticker-boy.png',
    accent: 'brand/retro/heart-33.png',
  },
  {
    dur: 78,
    art: 'brand/salvation.webp',
    hud: 'TOOL 03 // SACRED POSTER STUDIO',
    exe: 'VERSE_POSTER.EXE',
    title: 'VERSE POSTER STUDIO',
    sub: 'Search all 66 books of Scripture & layer sacred emblems on 1333 gallery art.',
    desk: 'captures/verse-poster-desktop.png',
    mob: 'captures/verse-poster-mobile.png',
    badges: ['Full BBE Search', '9:16 + 16:9', 'Sacred Emblems'],
    crest: 'brand/retro/chrome-1333.png',
    corner: 'brand/retro/angelman-sticker.png',
    accent: 'brand/retro/angel-halo-white.png',
  },
  {
    dur: 82,
    art: 'brand/retro/yote-1.webp',
    hud: 'TOOL 04 // SPRITE ANIMATOR',
    exe: 'SPRITE_ANIM.EXE',
    title: 'SPRITE ANIMATOR',
    sub: 'Mirror symmetry pixel art, Onion Skin frames, Undo/Redo & 16x Sprite Sheets.',
    desk: 'captures/sprite-animator-desktop.png',
    mob: 'captures/sprite-animator-mobile.png',
    badges: ['Mirror Draw', 'Onion Skin', '16x PNG Sheet'],
    crest: 'brand/retro/purple-aero-1333.png',
    corner: 'brand/retro/angel-sticker-big.png',
    accent: 'brand/retro/angel-sparkle.png',
  },
  {
    dur: 75,
    art: 'brand/crt-girl.webp',
    hud: 'TOOL 05 // DITHER & ASCII LAB',
    exe: 'DITHER_LAB.EXE',
    title: 'DITHER & ASCII LAB',
    sub: 'Floyd-Steinberg, Atkinson Mac, GameBoy palettes & Unicode Braille text art.',
    desk: 'captures/dither-lab-desktop.png',
    mob: 'captures/dither-lab-mobile.png',
    badges: ['Bayer & Mac Dither', 'Braille & ASCII', 'Instant Copy'],
    crest: 'brand/retro/chrome-1333.png',
    corner: 'brand/retro/elf-angel-grunge.png',
    accent: 'brand/retro/goth-cross.png',
  },
  {
    dur: 75,
    art: 'brand/alpine-lake.webp',
    hud: 'TOOL 06 // NATURE SANCTUARY',
    exe: 'SANCTUARY.EXE',
    title: 'NATURE SANCTUARY',
    sub: 'Procedural rain, wind, campfire & prayer timer alongside daily BBE Scripture.',
    desk: 'captures/nature-sanctuary-desktop.png',
    mob: 'captures/nature-sanctuary-mobile.png',
    badges: ['Pure Web Audio', 'Prayer Timer', 'Zero Ads'],
    crest: 'brand/retro/purple-aero-1333.png',
    corner: 'brand/retro/angel-halo-white.png',
    accent: 'brand/retro/heart-wings.png',
  },
  {
    dur: 75,
    art: 'brand/ar-girl.webp',
    hud: 'TOOL 07 // AI PROMPT ARCHITECT',
    exe: 'PROMPT_LAB.EXE',
    title: 'AI PROMPT LAB',
    sub: 'Visual illustration lexicon, 90s OVA anime tags & JSON prompt recipe builder.',
    desk: 'captures/prompt-lab-desktop.png',
    mob: 'captures/prompt-lab-mobile.png',
    badges: ['Visual Lexicon', 'JSON Export', 'Preset Recipes'],
    crest: 'brand/retro/chrome-1333.png',
    corner: 'brand/retro/chrome-eyes.png',
    accent: 'brand/retro/angel-sparkle.png',
  },
  {
    dur: 75,
    art: 'brand/to-the-father.webp',
    hud: 'TOOL 08 // PALETTE & CONTRAST LAB',
    exe: 'PALETTE_LAB.EXE',
    title: 'COLOR PALETTE LAB',
    sub: 'Extract 6 vivid hues from artwork, build harmonies & check WCAG contrast ratios.',
    desk: 'captures/palette-lab-desktop.png',
    mob: 'captures/palette-lab-mobile.png',
    badges: ['WCAG AA/AAA', 'Color Harmonies', 'CSS Export'],
    crest: 'brand/retro/purple-aero-1333.png',
    corner: 'brand/retro/holo-angel.png',
    accent: 'brand/retro/cross-wing.png',
  },
  {
    dur: 75,
    art: 'brand/retro/church-on-the-hill.webp',
    hud: 'TOOL 09 // 88X31 BLINKIE FORGE',
    exe: 'BLINKIE_88X31.EXE',
    title: '88X31 & BLINKIE FORGE',
    sub: 'Design indie-web Neocities buttons & blinkies with pixel fonts & HTML snippets.',
    desk: 'captures/button-forge-desktop.png',
    mob: 'captures/button-forge-mobile.png',
    badges: ['88x31 & 200x40', 'Pixel Fonts', 'PNG + HTML'],
    crest: 'brand/retro/chrome-1333.png',
    corner: 'brand/retro/goth-cross.png',
    accent: 'brand/retro/heart-33.png',
  },
  {
    dur: 75,
    art: 'brand/rockstar.webp',
    hud: 'TOOL 10 // MIX CONVERTER',
    exe: 'MIX_EXPORT.EXE',
    title: 'YT MIX CONVERTER',
    sub: 'Turn temporary YouTube Mix URLs into permanent shareable playlists & QR codes.',
    desk: 'captures/mix-converter-desktop.png',
    mob: 'captures/mix-converter-mobile.png',
    badges: ['Permanent URLs', 'QR Generator', 'Instant Export'],
    crest: 'brand/retro/purple-aero-1333.png',
    corner: 'brand/retro/angel-sticker-boy.png',
    accent: 'brand/retro/full-moon-white.png',
  },
];

export const SquareRetroMaster: React.FC = () => {
  // 80 (intro) + 860 (11 scenes) + 140 (outro) = 1080 frames (36s @ 30fps)
  return (
    <AbsoluteFill style={{backgroundColor: BRAND.bgDeep, fontFamily: "'Pretendard', 'Segoe UI', Arial, sans-serif"}}>
      <BrandFonts />
      <Series>
        <Series.Sequence durationInFrames={80}>
          <RetroBackdrop artFile="brand/the-firmament.webp" hudTag="13 <33 COVENANT // RETRO DESKTOP" />
          <RetroSquareIntro
            kicker="NEW DROP // ZERO PAYWALLS"
            lines={['10 FREEWARE', 'CREATIVE APPS', 'IN YOUR BROWSER']}
            subline="Photo layers, Web Audio synth, pixel sprites, scripture art, dither & indie-web generators inside 1333 TD&R."
            angelSticker="brand/retro/angel-sticker-big.png"
            previewShots={['captures/pixel-studio-layers.png', 'captures/sprite-animator-desktop.png']}
          />
        </Series.Sequence>

        {SCENES.map((s) => (
          <Series.Sequence key={s.title} durationInFrames={s.dur}>
            <RetroBackdrop artFile={s.art} hudTag={s.hud} />
            <RetroSquareWindow
              exeName={s.exe}
              title={s.title}
              subtitle={s.sub}
              desktopSrc={s.desk}
              mobileSrc={s.mob}
              badges={s.badges}
              crestSrc={s.crest}
              cornerStickerSrc={s.corner}
              accentStickerSrc={s.accent}
            />
          </Series.Sequence>
        ))}

        <Series.Sequence durationInFrames={140}>
          <RetroBackdrop artFile="brand/retro/into-the-world.webp" hudTag="13 <33 COVENANT // 4 DEPARTMENTS" />
          <RetroSquareOutro
            headline="EXPLORE ALL 4 DEPARTMENTS NOW"
            ctaUrl="1333COVENANT.COM/TDR"
            showDepartments
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
