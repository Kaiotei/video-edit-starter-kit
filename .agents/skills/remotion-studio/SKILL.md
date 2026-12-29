---
name: remotion-studio
description: >-
  Builds, previews, and renders programmatic videos with Remotion v4 (React + TypeScript).
  Use when creating or modifying compositions, scenes, springs, text animations, audio
  fades, slideshows, or video rendering commands.
---

# Remotion Studio (Remotion v4)

Follow these patterns when editing or authoring Remotion v4 compositions (recommended pinned
version: `4.0.531`).

## Core Structure

- `src/index.ts` calls `registerRoot(RemotionRoot)`.
- `src/Root.tsx` registers each `<Composition>` with `id`, `component`, `durationInFrames`,
  `fps`, `width`, and `height`.
- Compute durations from seconds so timing stays readable:
  ```ts
  const toFrames = (sec: number, fps: number) => Math.max(1, Math.round(sec * fps));
  ```
- Calculate `durationInFrames` dynamically from the config (intro + all slides + outro) so
  adding or lengthening a slide never clips the ending.

## Animation & Layout Rules

- Drive **every** animation from `useCurrentFrame()` and `useVideoConfig()`.
- **Never** use CSS `@keyframes`, CSS `transition`, `setTimeout`, or `Math.random()` — they
  produce flickering or inconsistent renders across parallel headless-browser frames.
- For smooth physical motion, use `spring({ frame, fps, config: { damping: 14, stiffness: 120 } })`.
- For linear or eased ranges, use `interpolate()` and **always clamp** bounds when values
  should stop at endpoints:
  ```ts
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  ```
- Chain back-to-back scenes with `<Series>` and `<Series.Sequence durationInFrames={...}>`,
  or place overlapping layers with `<Sequence from={...} durationInFrames={...}>`.
- Design components responsively using `const { width, height } = useVideoConfig();` so one
  component works cleanly across 9:16, 1:1, and 16:9.

## Media & Audio Assets

- Reference files in `public/` with `staticFile()` — **no leading slash**:
  - Good: `staticFile('media/photo1.jpg')`
  - Bad: `staticFile('/media/photo1.jpg')`
- Use `<Img>` for images so Remotion waits until each image decodes before capturing a frame.
- Use `<OffthreadVideo>` instead of `<Video>` for reliable frame-accurate video rendering.
- Use `<Audio>` for music/SFX and automate smooth fade-in and fade-out via the `volume`
  callback (receives the local frame number):
  ```tsx
  <Audio
    src={staticFile('media/song.mp3')}
    volume={(f) => {
      const fadeIn = interpolate(f, [0, Math.round(0.5 * fps)], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const fadeOutStart = Math.max(0, durationInFrames - Math.round(fadeOutSec * fps));
      const fadeOut = interpolate(f, [fadeOutStart, durationInFrames], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return targetVolume * fadeIn * fadeOut;
    }}
  />
  ```

## CLI Commands (Windows PowerShell)

Pass `--browser-executable` when Chrome or Edge is installed outside Remotion's default
cache path (for example `C:\Program Files\Google\Chrome\Application\chrome.exe` or
`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`).

```powershell
# Type-check before rendering
npx tsc --noEmit

# Interactive preview in browser
npx remotion studio --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"

# Render a single check frame quickly
npx remotion still VerticalReel9x16 output/check.png --frame=120 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"

# Render full MP4 (keep audio enabled; omit --muted when using <Audio>)
npx remotion render VerticalReel9x16 output/vertical-reel-9x16.mp4 --codec=h264 --pixel-format=yuv420p --crf=18 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"

# Fast 1-second test render
npx remotion render VerticalReel9x16 output/test.mp4 --frames=0-29 --codec=h264 --pixel-format=yuv420p --crf=18
```

## Troubleshooting

- **Missing media / 404**: Confirm the file sits inside `public/` and matches the exact
  filename and casing passed to `staticFile()`.
- **Browser launch error**: Pass `--browser-executable` pointing to local Chrome or Edge.
- **Cut-off text on 9:16**: Check safe zones (`top: 80`, `bottom: 240`, `right: 112`,
  `left: 56`) and reduce font size or wrap lines.
- **Slow renders**: Lower `Config.setConcurrency(...)` if memory is tight, or test with
  `--frames=0-60` before rendering the full timeline.
