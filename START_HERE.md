# Video Edit Starter Kit — Start Here

Welcome! This folder gives you everything you need to make polished social media videos
(TikTok, Instagram Reels, YouTube Shorts, Square posts, and YouTube widescreen) on Windows
— **no coding degree required**.

You can either double-click the simple menu files yourself, or open this folder in an AI
assistant and ask it to edit the video for you in plain English.

---

## 3-Step Quick Start

### Step 1 — Run One-Time Setup
Double-click **`1-SETUP.bat`**.
- It checks if **Node.js**, **FFmpeg**, and **Chrome or Edge** are installed.
- If Node.js or FFmpeg is missing, it asks if you want it to install them automatically
  using Windows' built-in installer (`winget`). Just type `Y` and press Enter.
- Then it installs the video studio packages inside this folder (`npm install`).
- You only need to do this once (takes 1–3 minutes).

### Step 2 — Preview Your Video
Double-click **`2-PREVIEW-STUDIO.bat`**.
- Your web browser opens an interactive video preview with a play button and timeline.
- You can inspect all 3 sample formats right away:
  - `VerticalReel9x16` — 1080x1920 (TikTok / Reels / Shorts)
  - `SquarePromo1x1` — 1080x1080 (Instagram / X square)
  - `LandscapeVideo16x9` — 1920x1080 (YouTube / desktop)

### Step 3 — Export Your Final MP4
Double-click **`3-RENDER-VIDEO.bat`**, pick a number (`1`, `2`, `3`, or `4` for all), and
wait while it saves the finished `.mp4` inside the **`output/`** folder. When it finishes,
File Explorer opens right to your video.

For quick edits on existing videos (adding music, trimming, joining clips, converting
horizontal to vertical, or burning captions), double-click **`4-FFMPEG-QUICK-TOOLS.bat`**.

---

## How to Customize With Your Own Photos, Clips & Music

1. **Drop your files into `public/media/`**:
   - Photos: `.jpg`, `.png`, `.webp`
   - Video clips: `.mp4`, `.mov`, `.webm`
   - Music: `.mp3`, `.wav`, `.m4a`
   - Tip: keep filenames simple (no weird symbols), e.g. `photo1.jpg`, `song.mp3`.
2. **Edit ONE file: `src/videoConfig.ts`** (open it in Notepad, VS Code, or ask your AI):
   - Change `THEME` colors (background, accent, text).
   - Change `INTRO` headline, kicker, and subtitle.
   - Edit `SLIDES` to list your files, how many seconds each stays on screen, titles, and
     short tags. Set `mediaType: 'image'` for photos or `mediaType: 'video'` for clips.
   - Change `OUTRO` headline and call-to-action link.
   - Set `AUDIO.musicFile` to `'media/song.mp3'` to include music automatically on render.
3. **Preview with `2-PREVIEW-STUDIO.bat`**, then **render with `3-RENDER-VIDEO.bat`**.

---

## How to Use With Any AI Tool

This kit works across all popular AI assistants:

- **Antigravity**: Open this folder as your workspace. It automatically finds `AGENTS.md`
  and the 3 skills in `.agents/skills/`.
- **Claude Code**: Open a terminal in this folder and run `claude`. It automatically loads
  `.claude/skills/`.
- **Cursor**: Open this folder in Cursor. It automatically loads
  `.cursor/rules/video-editor.mdc`.
- **Plain ChatGPT or Claude in a browser**: Open `AI_PROMPTS.md`, copy a prompt, fill in
  your details, and paste your `src/videoConfig.ts` into the chat so the AI can give you
  an updated version to paste back in.

---

## Plain-English Glossary

- **Remotion**: The engine that turns `src/videoConfig.ts` + your media into crisp animated
  videos (like a smart slide deck that exports as real MP4 video).
- **FFmpeg**: A fast behind-the-scenes toolbox for cutting, joining, resizing, captioning,
  and adding music to video files.
- **Composition**: One video format/layout (for example, `VerticalReel9x16`).
- **Frame / FPS**: Videos are flipbooks. `30fps` means 30 still images per second, so
  3 seconds = 90 frames.
- **Safe Zone**: The middle area of a vertical video that won't get covered by TikTok or
  Instagram buttons and captions.
- **SRT file**: A simple text file with timestamps used for subtitles/captions.
- **H.264 / `yuv420p`**: The universal MP4 video format that plays cleanly on iPhone,
  Android, Mac, Windows, TikTok, Instagram, and YouTube.

---

## What's Inside This Folder

```text
video-edit-starter-kit/
├── 1-SETUP.bat                  # One-time setup (checks Node, FFmpeg, installs deps)
├── 2-PREVIEW-STUDIO.bat         # Opens interactive browser video preview
├── 3-RENDER-VIDEO.bat           # Menu to export 9:16, 1:1, or 16:9 MP4s
├── 4-FFMPEG-QUICK-TOOLS.bat     # Menu to add music, trim, join, reframe, caption
├── START_HERE.md                # This guide
├── AI_PROMPTS.md                # Copy-paste prompts for beginners
├── AGENTS.md                    # Instructions for AI coding agents
├── .agents/skills/              # Skills for Antigravity & universal agents
├── .claude/skills/              # Same skills for Claude Code
├── .cursor/rules/               # Rules for Cursor
├── scripts/                     # PowerShell helpers used by the .bat files
├── public/media/                # Drop your photos, clips, and music here
├── output/                      # Finished MP4 videos appear here
├── src/
│   ├── videoConfig.ts           # MAIN FILE YOU EDIT (colors, text, slides, music)
│   ├── components/              # Reusable animated cards & layouts
│   └── compositions/            # VerticalReel9x16, SquarePromo1x1, LandscapeVideo16x9
└── examples/1333-reference/     # Optional layout blueprints to borrow ideas from
```

---

## Quick Troubleshooting

- **"Windows protected your PC"**: Click **More info → Run anyway** (only happens on
  downloaded `.bat` files). You can inspect the `.bat` and `scripts/*.ps1` files in
  Notepad anytime.
- **FFmpeg or Node "not recognized" after installing**: Close the terminal window and
  double-click the `.bat` file again so Windows picks up the refreshed PATH.
- **Red error about missing media**: Double-check the filename in `src/videoConfig.ts`
  matches the exact file in `public/media/` (for example `media/my-photo.jpg`).
- **No sound in output**: Make sure `AUDIO.musicFile` is set (like `'media/song.mp3'`)
  and the file exists in `public/media/`, or use `4-FFMPEG-QUICK-TOOLS.bat` option 1.
