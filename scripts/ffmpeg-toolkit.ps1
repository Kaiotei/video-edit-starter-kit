$ErrorActionPreference = "Continue"
$KitRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $KitRoot

. (Join-Path $PSScriptRoot "find-browser.ps1")
Update-SessionPath

$OutputDir = Join-Path $KitRoot "output"
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue) -or -not (Get-Command ffprobe -ErrorAction SilentlyContinue)) {
    Write-Host "[MISSING] FFmpeg or FFprobe was not found on PATH." -ForegroundColor Red
    Write-Host "Run 1-SETUP.bat to install FFmpeg, then close and reopen this tool." -ForegroundColor Yellow
    exit 1
}

function Clean-Path {
    param([string]$Raw)
    if ($null -eq $Raw) { return "" }
    return $Raw.Trim().Trim('"').Trim("'")
}

function Get-ClipDuration {
    param([string]$Path)
    $val = & ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$Path" 2>$null
    if ($val) { return [double]$val }
    return 0
}

function Test-HasAudio {
    param([string]$Path)
    $stream = & ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of default=nw=1:nk=1 "$Path" 2>$null
    return [bool]$stream
}

function Get-SafeOutName {
    param([string]$InputPath, [string]$Suffix)
    $base = [System.IO.Path]::GetFileNameWithoutExtension($InputPath)
    $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    return Join-Path $OutputDir "${base}-${Suffix}-${stamp}.mp4"
}

function Show-Result {
    param([string]$OutPath)
    if ($LASTEXITCODE -eq 0 -and (Test-Path -LiteralPath $OutPath)) {
        $sizeMB = [math]::Round((Get-Item -LiteralPath $OutPath).Length / 1MB, 2)
        Write-Host "[DONE] Saved: $OutPath ($sizeMB MB)" -ForegroundColor Green
        $info = & ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height,pix_fmt -of compact=p=0:nk=1 "$OutPath" 2>$null
        if ($info) {
            $info | ForEach-Object { Write-Host "       $_" -ForegroundColor Gray }
        }
    } else {
        Write-Host "[ERROR] FFmpeg did not complete successfully. Check the message above." -ForegroundColor Red
    }
}

while ($true) {
    Write-Host ""
    Write-Host "=========================================" -ForegroundColor Cyan
    Write-Host "  FFmpeg Quick Tools (Drag & Drop Ready)" -ForegroundColor Cyan
    Write-Host "=========================================" -ForegroundColor Cyan
    Write-Host "Tip: You can drag any file into this window and press Enter." -ForegroundColor Gray
    Write-Host ""
    Write-Host "  1) Add background music (with 2s fade-out)"
    Write-Host "  2) Trim / cut a video clip"
    Write-Host "  3) Join / merge 2 or more video clips"
    Write-Host "  4) Convert horizontal 16:9 to vertical 9:16"
    Write-Host "  5) Burn .srt subtitles onto a video"
    Write-Host "  6) Inspect video info (resolution, fps, duration, audio)"
    Write-Host "  Q) Quit"
    Write-Host ""

    $choice = (Read-Host "Pick an option (1-6 or Q)").Trim().ToUpper()

    switch ($choice) {
        "1" {
            $vid = Clean-Path (Read-Host "Drag in the VIDEO file")
            $aud = Clean-Path (Read-Host "Drag in the MUSIC file (.mp3, .wav, .m4a)")
            if (-not (Test-Path -LiteralPath $vid) -or -not (Test-Path -LiteralPath $aud)) {
                Write-Host "[ERROR] One or both files were not found." -ForegroundColor Red; continue
            }
            $volInput = (Read-Host "Music volume? (0.1 to 1.0, press Enter for 0.35)").Trim()
            $vol = 0.35
            if ($volInput) {
                $parsed = 0.0
                if ([double]::TryParse($volInput, [System.Globalization.NumberStyles]::Any, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$parsed)) {
                    $vol = $parsed
                }
            }
            $dur = Get-ClipDuration $vid
            $fadeDur = [math]::Min(2.0, [math]::Max(0.2, $dur * 0.25))
            $fadeStart = [math]::Max(0, $dur - $fadeDur)
            $ci = [System.Globalization.CultureInfo]::InvariantCulture
            $volStr = $vol.ToString("0.###", $ci)
            $fsStr = $fadeStart.ToString("0.###", $ci)
            $fdStr = $fadeDur.ToString("0.###", $ci)
            $out = Get-SafeOutName $vid "with-music"

            & ffmpeg -y -i "$vid" -i "$aud" `
                -filter_complex "[1:a]volume=${volStr},afade=t=out:st=${fsStr}:d=${fdStr}[a]" `
                -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$out"
            Show-Result $out
        }
        "2" {
            $vid = Clean-Path (Read-Host "Drag in the VIDEO file")
            if (-not (Test-Path -LiteralPath $vid)) {
                Write-Host "[ERROR] File not found." -ForegroundColor Red; continue
            }
            $start = (Read-Host "Start time (e.g. 00:00:05 or 5)").Trim()
            $end = (Read-Host "End time (e.g. 00:00:20 or 20)").Trim()
            if (-not $start -or -not $end) {
                Write-Host "[ERROR] Start and end times are required." -ForegroundColor Red; continue
            }
            $out = Get-SafeOutName $vid "trimmed"
            & ffmpeg -y -ss $start -to $end -i "$vid" `
                -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p `
                -c:a aac -b:a 192k -movflags +faststart "$out"
            Show-Result $out
        }
        "3" {
            Write-Host "Drag in each video clip one at a time. Leave blank and press Enter when done." -ForegroundColor Gray
            $clips = @()
            while ($true) {
                $p = Clean-Path (Read-Host "Clip #$($clips.Count + 1) (blank to finish)")
                if (-not $p) { break }
                if (-not (Test-Path -LiteralPath $p)) {
                    Write-Host "  Not found, skipping: $p" -ForegroundColor Yellow
                    continue
                }
                $clips += $p
            }
            if ($clips.Count -lt 2) {
                Write-Host "[ERROR] Need at least 2 valid clips to join." -ForegroundColor Red; continue
            }
            $resChoice = (Read-Host "Output shape? 1=Vertical 1080x1920, 2=Square 1080x1080, 3=Landscape 1920x1080 (Enter for 1)").Trim()
            $tw = 1080; $th = 1920
            if ($resChoice -eq "2") { $tw = 1080; $th = 1080 }
            elseif ($resChoice -eq "3") { $tw = 1920; $th = 1080 }

            $inputArgs = @()
            $filterParts = @()
            $concatInputs = ""
            for ($i = 0; $i -lt $clips.Count; $i++) {
                $inputArgs += @("-i", $clips[$i])
                $filterParts += "[$i`:v]scale=${tw}:${th}:force_original_aspect_ratio=decrease,pad=${tw}:${th}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p[v$i]"
                if (Test-HasAudio $clips[$i]) {
                    $filterParts += "[$i`:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a$i]"
                } else {
                    $cdur = (Get-ClipDuration $clips[$i]).ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
                    $filterParts += "anullsrc=r=48000:cl=stereo:d=${cdur}[a$i]"
                }
                $concatInputs += "[v$i][a$i]"
            }
            $filterParts += "${concatInputs}concat=n=$($clips.Count):v=1:a=1[v][a]"
            $filterStr = $filterParts -join ";"
            $out = Get-SafeOutName $clips[0] "joined"

            & ffmpeg -y @inputArgs -filter_complex $filterStr `
                -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p `
                -c:a aac -b:a 192k -movflags +faststart "$out"
            Show-Result $out
        }
        "4" {
            $vid = Clean-Path (Read-Host "Drag in the horizontal VIDEO file")
            if (-not (Test-Path -LiteralPath $vid)) {
                Write-Host "[ERROR] File not found." -ForegroundColor Red; continue
            }
            $mode = (Read-Host "Style? A = Center crop (fills screen), B = Blurred background (keeps full frame) [Enter for B]").Trim().ToUpper()
            $out = Get-SafeOutName $vid "vertical-9x16"
            if ($mode -eq "A") {
                & ffmpeg -y -i "$vid" `
                    -vf "crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920,setsar=1" `
                    -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$out"
            } else {
                & ffmpeg -y -i "$vid" `
                    -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=24:4[bg];[0:v]scale=1080:1920:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[v]" `
                    -map "[v]" -map 0:a? -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$out"
            }
            Show-Result $out
        }
        "5" {
            $vid = Clean-Path (Read-Host "Drag in the VIDEO file")
            $srt = Clean-Path (Read-Host "Drag in the .SRT subtitle file")
            if (-not (Test-Path -LiteralPath $vid) -or -not (Test-Path -LiteralPath $srt)) {
                Write-Host "[ERROR] One or both files were not found." -ForegroundColor Red; continue
            }
            $tempSrtName = "_temp_subs_$(Get-Random).srt"
            $tempSrtPath = Join-Path $KitRoot $tempSrtName
            Copy-Item -LiteralPath $srt -Destination $tempSrtPath -Force
            $out = Get-SafeOutName $vid "captioned"
            try {
                & ffmpeg -y -i "$vid" `
                    -vf "subtitles=${tempSrtName}:force_style='FontName=Arial,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,Outline=2,MarginV=60'" `
                    -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$out"
                Show-Result $out
            } finally {
                if (Test-Path -LiteralPath $tempSrtPath) {
                    Remove-Item -LiteralPath $tempSrtPath -Force
                }
            }
        }
        "6" {
            $vid = Clean-Path (Read-Host "Drag in the VIDEO file")
            if (-not (Test-Path -LiteralPath $vid)) {
                Write-Host "[ERROR] File not found." -ForegroundColor Red; continue
            }
            Write-Host ""
            & ffprobe -v error -show_entries format=duration,size,bit_rate:stream=index,codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels -of default=nw=1 "$vid"
        }
        "Q" {
            Write-Host "Bye!" -ForegroundColor Gray
            break
        }
        default {
            Write-Host "Unrecognized option. Please choose 1-6 or Q." -ForegroundColor Yellow
        }
    }

    if ($choice -eq "Q") { break }
}
