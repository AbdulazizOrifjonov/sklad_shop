$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$FrontendDir = Join-Path $Root "frontend"

Write-Host "==========================================" -ForegroundColor Yellow
Write-Host "  UstaShop — Local Sayt & Telegram Bot" -ForegroundColor Red
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host "[1/2] Frontend ishga tushmoqda: http://localhost:3000 ..." -ForegroundColor Cyan

$frontendProc = Start-Process -FilePath "cmd.exe" -ArgumentList "/c cd /d `"$FrontendDir`" && npm run dev" -PassThru -NoNewWindow

Start-Sleep -Seconds 2
Write-Host "[2/2] Telegram Bot va API serveri ishga tushmoqda (port 5002)..." -ForegroundColor Cyan

try {
  Push-Location $Root
  node tools/telegram_product_bot.js
} finally {
  Pop-Location
  if ($frontendProc -and !$frontendProc.HasExited) {
    cmd /c "taskkill /T /F /PID $($frontendProc.Id) >nul 2>&1"
  }
}
