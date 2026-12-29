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

$browser = Get-BrowserExecutable
$argsList = @("remotion", "studio")
if ($browser) {
    $argsList += "--browser-executable=$browser"
    Write-Host "Using browser: $browser" -ForegroundColor Gray
}

Write-Host "Starting Remotion Studio..." -ForegroundColor Cyan
Write-Host "Close this window (or press Ctrl+C) when you are done previewing." -ForegroundColor Gray
Write-Host ""

& npx @argsList
