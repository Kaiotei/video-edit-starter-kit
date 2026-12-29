---
name: ffmpeg-editor
description: >-
  Performs practical video editing with FFmpeg and FFprobe on Windows PowerShell:
  inspecting metadata, trimming clips, joining videos, adding/fading background music,
  mixing voiceover with ducking, converting 16:9 to 9:16, burning SRT subtitles,
  changing speed, and extracting thumbnails. Use for direct clip or audio processing.
---

# FFmpeg Editor (Windows PowerShell Cookbook)

Use these tested commands for direct video and audio edits. Always quote paths in
PowerShell so spaces in Windows folders work safely, and never overwrite an input file in
place.

## 1. Inspect Clip Metadata (`ffprobe`)

```powershell
ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt -of json "input.mp4"
```

Get plain numeric duration (seconds):

```powershell
$dur = [double](ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "input.mp4")
```

## 2. Trim / Cut a Clip

Fast stream copy (cuts near nearest keyframe, near-instant):

```powershell
ffmpeg -y -ss 00:00:05 -to 00:00:20 -i "input.mp4" -c copy -movflags +faststart "output/trimmed.mp4"
```

Frame-accurate re-encode (exact timestamps, safe for all social players):

```powershell
ffmpeg -y -ss 00:00:05 -to 00:00:20 -i "input.mp4" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "output/trimmed.mp4"
```

## 3. Join / Merge Multiple Clips Safely

Normalize every clip to the same resolution (`1080x1920`), `30fps`, `yuv420p`, and audio
rate so mismatched phone and desktop clips join without errors. When a clip has no audio,
generate silence or omit audio handling per clip.

```powershell
# Example joining 2 clips WITH audio into 1080x1920 30fps
ffmpeg -y -i "clip1.mp4" -i "clip2.mp4" -filter_complex `
  "[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30[v0];
   [1:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30[v1];
   [0:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a0];
   [1:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a1];
   [v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" `
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "output/joined.mp4"
```

If all clips are already identical codec/resolution/fps, you can use the concat demuxer:
create `list.txt` containing `file 'clip1.mp4'` lines and run:

```powershell
ffmpeg -y -f concat -safe 0 -i "list.txt" -c copy -movflags +faststart "output/joined.mp4"
```

## 4. Add Background Music to a Silent Video (with 2s Fade-Out)

```powershell
$dur = [double](ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "video.mp4")
$fadeStart = [math]::Max(0, $dur - 2)
$fadeStartStr = $fadeStart.ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)

ffmpeg -y -i "video.mp4" -i "music.mp3" `
  -filter_complex "[1:a]volume=0.35,afade=t=out:st=${fadeStartStr}:d=2[a]" `
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "output/with-music.mp4"
```

## 5. Mix Voiceover + Background Music (Sidechain Ducking)

Automatically dips music whenever the speaker talks, then raises it back smoothly:

```powershell
ffmpeg -y -i "voice.mp4" -i "music.mp3" -filter_complex `
  "[1:a]volume=0.28,aloop=loop=-1:size=2e+09[bgm];
   [bgm][0:a]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[ducked];
   [0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2[a]" `
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "output/ducked.mp4"
```

## 6. Convert 16:9 Landscape to 9:16 Vertical

Option A — Center crop (fills screen, trims left/right edges):

```powershell
ffmpeg -y -i "landscape.mp4" -vf "crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920,setsar=1" `
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "output/vertical-crop.mp4"
```

Option B — Blurred background fit (keeps the full wide frame visible):

```powershell
ffmpeg -y -i "landscape.mp4" -filter_complex `
  "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=24:4[bg];
   [0:v]scale=1080:1920:force_original_aspect_ratio=decrease[fg];
   [bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[v]" `
  -map "[v]" -map 0:a? -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "output/vertical-blur.mp4"
```

## 7. Burn `.srt` Subtitles (Windows Path Safe)

Windows drive-letter colons (like `C:\path\subs.srt`) break FFmpeg's `subtitles=` filter
unless escaped (`C\\:/path/subs.srt`). The most reliable Windows pattern is to copy the
`.srt` to a temporary relative filename in the working directory and remove it afterward:

```powershell
Copy-Item "C:\path\to\captions.srt" ".\_temp_subs.srt" -Force
ffmpeg -y -i "input.mp4" `
  -vf "subtitles=_temp_subs.srt:force_style='FontName=Arial,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,Outline=2,MarginV=60'" `
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "output/captioned.mp4"
Remove-Item ".\_temp_subs.srt" -Force
```

## 8. Speed Change & Thumbnail Extraction

2x speed (video + pitch-preserving audio; chain `atempo` filters for factors outside `0.5`–`2.0`):

```powershell
ffmpeg -y -i "input.mp4" -filter_complex "[0:v]setpts=0.5*PTS[v];[0:a]atempo=2.0[a]" `
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "output/fast-2x.mp4"
```

Extract a single PNG thumbnail at 2 seconds:

```powershell
ffmpeg -y -ss 00:00:02 -i "input.mp4" -frames:v 1 "output/thumbnail.png"
```

## Verification Checklist

1. Run `ffprobe` on the output file and confirm expected duration, width, height, and codec.
2. Check that `pix_fmt` is `yuv420p` (required by QuickTime, iOS, and most social apps).
3. Confirm an audio stream exists when sound is intended, and verify file size is non-zero.
