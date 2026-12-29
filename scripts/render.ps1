$ErrorActionPreference = "Continue"
$KitRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $KitRoot

. (Join-Path $PSScriptRoot "find-browser.ps1")
Update-SessionPath

if (-not (Test-Path -LiteralPath (Join-Path $KitRoot "node_modules"))) {
    Write-Host "[STOP] Packages are not installed yet." -ForegroundColor Yellow
    Write-Host "Please double-click 1-SETUP.bat first, then try again." -ForegroundColor Yellow
    exit 1
}

$OutputDir = Join-Path $KitRoot "output"
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

$browser = Get-BrowserExecutable
$hasFfprobe = [bool](Get-Command ffprobe -ErrorAction SilentlyContinue)

function Invoke-RenderJob {
    param(
        [string]$CompId,
        [string]$OutFile
    )
    $targetPath = Join-Path $OutputDir $OutFile
    $argsList = @(
        "remotion", "render",
        $CompId,
        $targetPath,
        "--codec=h264",
        "--pixel-format=yuv420p",
        "--crf=18"
    )
    if ($browser) {
        $argsList += "--browser-executable=$browser"
    }

    Write-Host ""
    Write-Host "Rendering $CompId -> output\$OutFile ..." -ForegroundColor Cyan
    & npx @argsList
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $targetPath)) {
        Write-Host "[ERROR] Render failed for $CompId." -ForegroundColor Red
        return $false
    }

    $sizeMB = [math]::Round((Get-Item -LiteralPath $targetPath).Length / 1MB, 2)
    Write-Host "[DONE] Saved output\$OutFile ($sizeMB MB)" -ForegroundColor Green
    if ($hasFfprobe) {
        $info = & ffprobe -v error -select_streams v:0 -show_entries format=duration:stream=width,height,r_frame_rate,pix_fmt -of default=nw=1 "$targetPath" 2>$null
        if ($info) {
            Write-Host "       $($info -join ' | ')" -ForegroundColor Gray
        }
    }
    return $true
}

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  Video Edit Starter Kit - Render MP4" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  1) Vertical Reel 9:16  (TikTok / Reels / Shorts)"
Write-Host "  2) Square Promo 1:1    (Instagram / X)"
Write-Host "  3) Landscape 16:9      (YouTube / Desktop)"
Write-Host "  4) Render ALL 3 formats"
Write-Host "  5) Custom composition ID"
Write-Host "  Q) Quit"
Write-Host ""

$choice = (Read-Host "Pick an option (1-5 or Q)").Trim()
$renderedAny = $false

switch ($choice.ToUpper()) {
    "1" { $renderedAny = Invoke-RenderJob "VerticalReel9x16" "vertical-reel-9x16.mp4" }
    "2" { $renderedAny = Invoke-RenderJob "SquarePromo1x1" "square-promo-1x1.mp4" }
    "3" { $renderedAny = Invoke-RenderJob "LandscapeVideo16x9" "landscape-video-16x9.mp4" }
    "4" {
        $r1 = Invoke-RenderJob "VerticalReel9x16" "vertical-reel-9x16.mp4"
        $r2 = Invoke-RenderJob "SquarePromo1x1" "square-promo-1x1.mp4"
        $r3 = Invoke-RenderJob "LandscapeVideo16x9" "landscape-video-16x9.mp4"
        $renderedAny = ($r1 -or $r2 -or $r3)
    }
    "5" {
        $comp = (Read-Host "Enter composition ID (e.g. VerticalReel9x16)").Trim()
        $file = (Read-Host "Enter output filename (e.g. my-video.mp4)").Trim()
        if ($comp -and $file) {
            if (-not $file.EndsWith(".mp4", [System.StringComparison]::OrdinalIgnoreCase)) {
                $file = "$file.mp4"
            }
            $renderedAny = Invoke-RenderJob $comp $file
        } else {
            Write-Host "Cancelled: missing composition ID or filename." -ForegroundColor Yellow
        }
    }
    "Q" { Write-Host "Bye!" -ForegroundColor Gray; exit 0 }
    default { Write-Host "Unrecognized choice. Run 3-RENDER-VIDEO.bat again." -ForegroundColor Yellow }
}

if ($renderedAny) {
    Write-Host ""
    Write-Host "Opening output folder..." -ForegroundColor Green
    Start-Process explorer.exe $OutputDir
}
