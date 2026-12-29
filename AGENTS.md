# Video Edit Starter Kit — Agent Instructions

This workspace is a beginner-friendly Windows video-editing kit built on **Remotion v4**
(`4.0.531`, pinned) and **FFmpeg**. The user may be new to AI and programming, so keep
explanations warm, concise, and free of unnecessary jargon.

## Skills Available

Read the matching skill before starting a video task:

- `.agents/skills/video-editor/SKILL.md` — Orchestrator, tool selection, specs, safe zones, pacing
- `.agents/skills/remotion-studio/SKILL.md` — Remotion v4 authoring, audio fades, Windows CLI
- `.agents/skills/ffmpeg-editor/SKILL.md` — Windows PowerShell FFmpeg & FFprobe recipes

(Identical mirrors live in `.claude/skills/` for Claude Code.)

## Key Files

- `src/videoConfig.ts` — Single source of truth for theme colors, intro, slides, outro,
  and background music. **Prefer editing `src/videoConfig.ts` first** before modifying
  React components.
- `public/media/` — User photos, video clips, and audio tracks (referenced via
  `staticFile('media/filename.ext')`, no leading slash).
- `src/compositions/` — `VerticalReel9x16` (`1080x1920`), `SquarePromo1x1` (`1080x1080`),
  `LandscapeVideo16x9` (`1920x1080`). All use `getTotalFrames(30)` so durations stay synced.
- `output/` — Final rendered MP4 exports.
- `examples/1333-reference/` — Optional layout blueprints for inspiration only. They
  intentionally exclude private brand artwork; never import them directly into `src/`.

## Working Rules

1. Keep Remotion pinned at `4.0.531` — do not run upgrade commands.
2. On Windows, always quote paths and detect Chrome/Edge via `scripts/find-browser.ps1`
   when running Remotion CLI commands.
3. For FFmpeg `subtitles=` filters on Windows, avoid raw `C:\` colons by copying the
   `.srt` to a temporary relative filename in the working directory and removing it after.
4. Always verify rendered MP4s with `ffprobe` (resolution, fps, `yuv420p`, duration, and
   audio stream if expected) and report the exact output path in plain English.
5. Do not overwrite user source media files; write new outputs into `output/`.
