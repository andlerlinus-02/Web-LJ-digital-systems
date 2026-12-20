# LJ Digital Systems (ljds-web) -> IONOS Cloud VPS Deployment (/root/stacks/lj-digital-systems)
$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

$server = "IONOS-root"
$destDir = "/root/stacks/lj-digital-systems"
$archive = Join-Path $env:TEMP "ljds-deploy.tar.gz"

Write-Host "============================================================================" -ForegroundColor Cyan
Write-Host "  LJ Digital Systems -> IONOS VPS Deployment ($destDir)" -ForegroundColor Cyan
Write-Host "============================================================================" -ForegroundColor Cyan

Write-Host "[1/5] Zielverzeichnisse auf IONOS sicherstellen..." -ForegroundColor Yellow
ssh $server "mkdir -p ${destDir}/config"

Write-Host "[2/5] Paketiere Projektdateien (ohne node_modules, .next, .env, Drafts)..." -ForegroundColor Yellow
if (Test-Path $archive) { Remove-Item -Force $archive }
tar -czf $archive `
  --exclude="node_modules" `
  --exclude=".next" `
  --exclude=".git" `
  --exclude=".env" `
  --exclude="config/service_account.json" `
  --exclude="legacy-draft" `
  --exclude="IHK-Vorbereitung" `
  --exclude="public/assets/20260728_120555.jpg" `
  .

Write-Host "[3/5] Uebertrage Archiv, .env und Vertex AI Credentials..." -ForegroundColor Yellow
scp $archive "${server}:${destDir}/ljds-deploy.tar.gz"
scp ".env" "${server}:${destDir}/.env"
scp "config/service_account.json" "${server}:${destDir}/config/service_account.json"
Remove-Item -Force $archive

Write-Host "[4/5] Entpacke, baue Docker-Image ljds-web und starte Container..." -ForegroundColor Yellow
ssh $server "cd ${destDir} && tar -xzf ljds-deploy.tar.gz && rm -f ljds-deploy.tar.gz && sed -i 's|D:\\\\Projekte\\\\Landing Page Linus\\\\config\\\\service_account.json|/app/config/service_account.json|g' .env && docker compose up -d --build"

Write-Host "[5/5] Healthcheck auf IONOS (Web + Gemini Live Relay)..." -ForegroundColor Green
Start-Sleep -Seconds 4
ssh $server "docker ps --filter name=ljds-web --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'"
$webCode = ssh $server "curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3035/"
$liveHealth = ssh $server "curl -s http://127.0.0.1:3036/health"
Write-Host "Web HTTP Status: $webCode" -ForegroundColor Cyan
Write-Host "Live Relay Health: $liveHealth" -ForegroundColor Cyan
Write-Host "============================================================================" -ForegroundColor Cyan
Write-Host "  Subdomain: https://ljds.alpha-vision-ai.de" -ForegroundColor Cyan
Write-Host "============================================================================" -ForegroundColor Cyan
