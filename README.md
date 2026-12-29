# Video Edit Starter Kit (Windows + Universal AI Skills)

> **Beginner-friendly video studio in a folder.** Turn photos, clips, text, and music into crisp **9:16** (TikTok / Reels / Shorts), **1:1** (Instagram / X), and **16:9** (YouTube) MP4 videos on Windows using **Remotion v4** and **FFmpeg** — with double-click menus and built-in AI skills.

### [Download `video-edit-starter-kit.zip` (1-Click Latest Release)](https://github.com/Kaiotei/video-edit-starter-kit/releases/latest/download/video-edit-starter-kit.zip)

*(Don't use Git? Just click the link above, right-click the downloaded `.zip` → **Extract All**, and open the folder!)*

---

## 3-Step Quick Start (No Coding Required)

1. **Double-click `1-SETUP.bat`** *(one time only)*
   - Checks for **Node.js**, **FFmpeg**, and **Chrome / Edge**.
   - If Node.js or FFmpeg is missing, offers to install them automatically via Windows `winget`.
   - Installs the local video studio packages (`npm install`).
2. **Double-click `2-PREVIEW-STUDIO.bat`**
   - Opens an interactive video preview with a play button and timeline in your browser.
3. **Double-click `3-RENDER-VIDEO.bat`** *(or `4-FFMPEG-QUICK-TOOLS.bat`)*
   - Pick `1` (9:16 Vertical), `2` (1:1 Square), `3` (16:9 Landscape), or `4` (All 3).
   - Saves finished H.264 MP4s straight into `output/` and opens File Explorer when done.

Read **[START_HERE.md](./START_HERE.md)** for the full walkthrough and glossary, or grab ready-to-paste prompts from **[AI_PROMPTS.md](./AI_PROMPTS.md)**.

---

## Works With Every AI Assistant Out of the Box

Open this folder in your favorite AI tool — the video-editing skills load automatically:

| AI Tool | Included Configuration |
| --- | --- |
| **Antigravity** & universal agents | `AGENTS.md` + `.agents/skills/{video-editor,remotion-studio,ffmpeg-editor}/SKILL.md` |
| **Claude Code** | `.claude/skills/{video-editor,remotion-studio,ffmpeg-editor}/SKILL.md` |
| **Cursor** | `.cursor/rules/video-editor.mdc` |
| **ChatGPT / Claude Web** | Copy-and-paste prompt templates in [`AI_PROMPTS.md`](./AI_PROMPTS.md) |

---

## Customize Everything in One File

Drop your photos (`.jpg`, `.png`, `.webp`), video clips (`.mp4`), or music (`.mp3`, `.wav`) into **`public/media/`**, then edit **[`src/videoConfig.ts`](./src/videoConfig.ts)** (or ask your AI to edit it for you):

- **`THEME`** — Background, surface, accent, and text colors
- **`INTRO`** — Hook kicker, big spring-animated title lines, and subtitle
- **`SLIDES`** — Your photos or video clips, per-slide duration in seconds, headlines, captions, and pill tags
- **`OUTRO`** — Final headline and call-to-action banner
- **`AUDIO`** — Optional background music track with automatic smooth fade-in and fade-out

---

## Built-In FFmpeg Quick Tools (`4-FFMPEG-QUICK-TOOLS.bat`)

Drag and drop any existing video or audio file into the window to:

1. **Add background music** with custom volume and automatic 2-second fade-out
2. **Trim / cut** a video clip between exact timestamps
3. **Join / merge** 2 or more clips (automatically normalizes mismatched resolutions, frame rates, and silent/audio tracks)
4. **Convert horizontal 16:9 → vertical 9:16** (center crop or blurred background fill)
5. **Burn `.srt` subtitles** cleanly onto any video (handles Windows drive paths safely)
6. **Inspect video metadata** (resolution, FPS, codecs, duration, audio streams)

---

## Folder Structure

```text
video-edit-starter-kit/
├── 1-SETUP.bat                  # One-time setup (Node, FFmpeg, npm install)
├── 2-PREVIEW-STUDIO.bat         # Live browser preview (Remotion Studio)
├── 3-RENDER-VIDEO.bat           # Interactive MP4 render menu (9:16, 1:1, 16:9)
├── 4-FFMPEG-QUICK-TOOLS.bat     # Drag-and-drop FFmpeg editing menu
├── START_HERE.md                # Beginner guide, glossary & troubleshooting
├── AI_PROMPTS.md                # Copy-paste prompts for non-programmers
├── AGENTS.md                    # Universal agent instructions
├── .agents/skills/              # Universal & Antigravity video-editing skills
├── .claude/skills/              # Claude Code video-editing skills
├── .cursor/rules/               # Cursor rule
├── scripts/                     # Windows PowerShell helpers
├── public/media/                # Drop your photos, video clips & music here
├── output/                      # Rendered MP4 videos land here
├── src/
│   ├── videoConfig.ts           # Single config file for colors, text, slides & music
│   ├── components/              # Responsive animated backdrops, titles, slides & audio
│   └── compositions/            # VerticalReel9x16, SquarePromo1x1, LandscapeVideo16x9
└── examples/1333-reference/     # Optional layout blueprints for inspiration
```

---

## License

Released under the [MIT License](./LICENSE).
