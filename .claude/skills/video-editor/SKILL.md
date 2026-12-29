---
name: video-editor
description: >-
  Orchestrates end-to-end video editing using Remotion (motion graphics, title cards,
  multi-slide promos, kinetic typography, branded layouts) and FFmpeg (trimming,
  joining clips, audio mixing/ducking, burning SRT captions, aspect-ratio conversion,
  and final encoding). Use when the user asks to create, edit, cut, caption, add music to,
  reformat, or render a video.
---

# Video Editor (Orchestrator)

Use this skill as the starting point for any video creation or editing request. Pick the
right tool (or combine both), keep exports consistent, and explain changes in plain English
when working with non-technical users.

## Tool Selection

| Goal | Tool | Companion Skill |
| --- | --- | --- |
| Motion graphics, animated titles, multi-slide promos, branded layouts, kinetic text, photo reels with Ken Burns motion | **Remotion** | [remotion-studio](../remotion-studio/SKILL.md) |
| Trim/cut raw clips, join videos, add/fade background music, mix voiceover with ducking, burn `.srt` captions, reframe 16:9 to 9:16, inspect or compress MP4s | **FFmpeg & FFprobe** | [ffmpeg-editor](../ffmpeg-editor/SKILL.md) |
| Build an animated edit in Remotion, then master audio/captions/format variants | **Remotion → FFmpeg** | Both |

## Standard Export Specifications

| Target | Resolution | Aspect | FPS | Video Codec | Audio Codec |
| --- | --- | --- | --- | --- | --- |
| TikTok / Instagram Reels / YouTube Shorts | `1080x1920` | 9:16 | `30` | H.264 (`libx264`), `yuv420p`, CRF `18` | AAC `192k`, 48 kHz |
| Instagram / X Square Feed | `1080x1080` | 1:1 | `30` | H.264 (`libx264`), `yuv420p`, CRF `18` | AAC `192k`, 48 kHz |
| YouTube / Desktop Landscape | `1920x1080` | 16:9 | `30` | H.264 (`libx264`), `yuv420p`, CRF `18` | AAC `192k`, 48 kHz |

Always add `-movflags +faststart` when encoding final MP4s with FFmpeg so web and mobile
players begin playback immediately.

## Safe-Zone Margins (9:16 Vertical Video)

Platform UI overlays (username, caption, like/share rail, top status bar) cover the edges
of vertical videos. Keep titles, subtitles, and key subjects inside:

- **Top**: `80px`
- **Bottom**: `240px`
- **Right**: `112px`
- **Left**: `56px`

For 1:1 and 16:9 layouts, keep at least `56px`–`80px` breathing room on all sides.

## Pacing Rules

- **Hook**: Deliver the main promise or strongest visual within the first **2–3 seconds**.
- **Scene length**: Hold most slides/shots for **2.5–4 seconds** (`75–120` frames at `30fps`).
  Keep text concise enough to read aloud inside that window.
- **Outro / CTA**: Hold for **3–4 seconds** so viewers can read the handle or link.
- **Audio**: Keep background music beneath speech (`0.15`–`0.25` volume) and fade music out
  smoothly over the final **2 seconds**. For music-only reels, `0.35`–`0.85` works well
  depending on track loudness.

## Workflow for Beginner-Friendly Projects

1. If the project contains `src/videoConfig.ts`, **edit `src/videoConfig.ts` first** before
   rewriting React components. Users can easily review and tweak colors, text, durations,
   media filenames, and music in one place.
2. Put user-provided photos, video clips, and audio files in `public/media/` and reference
   them with relative names via `staticFile('media/filename.ext')`.
3. Preview changes before full renders:
   - Use Remotion Studio (`npx remotion studio`) for interactive timeline review, or
   - Render a fast check frame (`npx remotion still <CompId> check.png --frame=120`).
4. **Always verify the final MP4 with `ffprobe`**: confirm file exists, resolution, fps,
   pixel format (`yuv420p`), duration, and audio stream (if expected).
5. Summarize what changed in short, jargon-free bullets and state the exact output file path.
