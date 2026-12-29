# Copy-and-Paste AI Prompts

Open this folder in your AI assistant (Antigravity, Claude Code, or Cursor) and paste any
prompt below — just swap in the bracketed parts. If you're using ChatGPT or Claude in a
web browser, also paste the contents of `src/videoConfig.ts` along with your prompt.

---

## 1. Make a Vertical Reel From My Photos

> I dropped these photos into `public/media/`: `[photo1.jpg, photo2.jpg, photo3.jpg]`.
> Update `src/videoConfig.ts` to make a punchy 15-second vertical reel about `[your topic]`.
> Keep the intro hook under 3 seconds, give each slide short readable text and 2–3 tags,
> and end with a call to action for `[your link or @handle]`. Then render a quick check
> frame so I can review it.

## 2. Swap in My Brand Colors & Style

> Change `THEME` in `src/videoConfig.ts` to match my brand vibe: `[describe colors/mood,
> e.g. warm cream background, forest green accent, dark charcoal text]`. Keep all text
> high-contrast and easy to read on a phone screen.

## 3. Add Background Music With Smooth Fade-Out

> I put `[song.mp3]` in `public/media/`. Update `AUDIO` in `src/videoConfig.ts` so the
> music plays softly (`0.35` volume) under the whole video and fades out smoothly over the
> last 2 seconds. Render `VerticalReel9x16` to `output/` and verify with `ffprobe` that
> the audio track is included.

*(Or for a video you already have:)*

> Use FFmpeg to add `[C:\path\to\song.mp3]` to `[C:\path\to\video.mp4]` at `0.4` volume
> with a 2-second fade-out at the end, trimmed to the video's length. Save it to `output/`.

## 4. Trim a Raw Clip & Burn Captions

> Trim `[C:\path\to\raw.mp4]` from `[00:00:08]` to `[00:00:32]`, burn the subtitles from
> `[C:\path\to\captions.srt]` with clean white text and a black outline, and save a
> phone-friendly H.264 `yuv420p` MP4 to `output/`. Remember to handle Windows paths safely
> for the subtitles filter.

## 5. Turn a Horizontal YouTube Video Into a Vertical Reel

> Convert `[C:\path\to\landscape.mp4]` (16:9) into a `1080x1920` (9:16) vertical video
> with a blurred background fill so nothing gets cut off on the sides. Save it to `output/`
> and verify the final dimensions with `ffprobe`.

## 6. Borrow a Layout From the Reference Examples

> Look at `examples/1333-reference/components/DeviceFrame.tsx` and explain in plain
> English how it layers a desktop screenshot and phone frame. Then adapt that layout
> idea into a new component in `src/components/` using my `THEME` colors from
> `src/videoConfig.ts` (do not reference any missing 1333 artwork files).

## 7. Fix an Error (Plain English)

> I ran `[3-RENDER-VIDEO.bat / 2-PREVIEW-STUDIO.bat / 4-FFMPEG-QUICK-TOOLS.bat]` and got
> this error:
> `[paste the error text]`
> Please explain what caused it in simple terms, fix it safely, and tell me what to click
> next.
