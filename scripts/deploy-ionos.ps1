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
ssh $server "cd ${destDir} && tar -xzf ljds-deploy.tar.gz && rm -f ljds-deploy.tar.gz && sed -i 's|^GOOGLE_APPLICATION_CREDENTIALS=.*|GOOGLE_APPLICATION_CREDENTIALS=/app/config/service_account.json|' .env && docker compose up -d --build"

Write-Host "[5/5] Healthcheck auf IONOS (Web + Gemini Live Relay)..." -ForegroundColor Green
Start-Sleep -Seconds 4
ssh -n -o BatchMode=yes -o ConnectTimeout=10 $server "docker ps --filter name=ljds-web --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}' && curl -sS -m 15 -o /dev/null -w 'Web HTTP Status: %{http_code}\n' http://127.0.0.1:3035/ && curl -sS -m 15 http://127.0.0.1:3036/health && echo ''"
Write-Host "============================================================================" -ForegroundColor Cyan
Write-Host "  Subdomain: https://ljds.alpha-vision-ai.de" -ForegroundColor Cyan
Write-Host "============================================================================" -ForegroundColor Cyan
