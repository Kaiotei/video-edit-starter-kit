$ErrorActionPreference = "Continue"
$KitRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $KitRoot

. (Join-Path $PSScriptRoot "find-browser.ps1")
Update-SessionPath

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  Video Edit Starter Kit - Setup Check" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

$hasWinget = [bool](Get-Command winget -ErrorAction SilentlyContinue)

# 1. Check Node.js
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCmd) {
    $nodeVer = & node -v 2>$null
    Write-Host "[OK] Node.js found: $nodeVer" -ForegroundColor Green
} else {
    Write-Host "[MISSING] Node.js is not installed." -ForegroundColor Yellow
    if ($hasWinget) {
        $ans = Read-Host "Install Node.js LTS automatically with winget? (Y/N)"
        if ($ans -match '^[Yy]') {
            & winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements
            Update-SessionPath
            $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
        }
    }
    if (-not $nodeCmd) {
        Write-Host "Please install Node.js LTS from: https://nodejs.org/" -ForegroundColor Yellow
        Write-Host "After installing, close this window and run 1-SETUP.bat again." -ForegroundColor Yellow
    }
}

# 2. Check FFmpeg
$ffmpegCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
if ($ffmpegCmd) {
    $ffLine = (& ffmpeg -version 2>$null | Select-Object -First 1)
    Write-Host "[OK] FFmpeg found: $ffLine" -ForegroundColor Green
} else {
    Write-Host "[MISSING] FFmpeg is not installed." -ForegroundColor Yellow
    if ($hasWinget) {
        $ans = Read-Host "Install FFmpeg automatically with winget? (Y/N)"
        if ($ans -match '^[Yy]') {
            & winget install --id Gyan.FFmpeg -e --accept-package-agreements --accept-source-agreements
            Update-SessionPath
            $ffmpegCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
        }
    }
    if (-not $ffmpegCmd) {
        Write-Host "Please install FFmpeg from: https://www.gyan.dev/ffmpeg/builds/" -ForegroundColor Yellow
        Write-Host "After installing, close this window and run 1-SETUP.bat again." -ForegroundColor Yellow
    }
}

# 3. Check Chrome / Edge
$browser = Get-BrowserExecutable
if ($browser) {
    Write-Host "[OK] Browser found: $browser" -ForegroundColor Green
} else {
    Write-Host "[NOTE] Chrome/Edge not found in default Program Files paths." -ForegroundColor Yellow
    Write-Host "       Remotion can still download its own browser or use Chrome if installed." -ForegroundColor Yellow
}

Write-Host ""

# 4. Install npm dependencies
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "[STOP] npm is not ready yet. Install Node.js, restart this window, and run 1-SETUP.bat again." -ForegroundColor Red
    exit 1
}

Write-Host "Installing video studio packages (npm install)..." -ForegroundColor Cyan
Write-Host "This can take 1-3 minutes the first time." -ForegroundColor Gray
& npm install
if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath (Join-Path $KitRoot "node_modules"))) {
    Write-Host ""
    Write-Host "[ERROR] npm install did not finish cleanly. Scroll up to inspect the error message." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "  Setup complete!" -ForegroundColor Green
Write-Host "  Next step: double-click 2-PREVIEW-STUDIO.bat" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
