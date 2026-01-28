# Development Server Startup Script
# Run this script to start both backend and frontend servers

Write-Host "🚀 Starting LinguaAI Hub Development Servers..." -ForegroundColor Cyan
Write-Host ""

# Check if .env files exist
if (-not (Test-Path "backend\.env")) {
    Write-Host "⚠️  Warning: backend/.env file not found" -ForegroundColor Yellow
    Write-Host "   Create backend/.env with DATABASE_URL and other required variables" -ForegroundColor Yellow
}

if (-not (Test-Path ".env")) {
    Write-Host "⚠️  Warning: .env file not found in root" -ForegroundColor Yellow
    Write-Host "   Creating .env with default values..." -ForegroundColor Yellow
    "VITE_API_BASE_URL=http://localhost:3000" | Out-File -FilePath ".env" -Encoding utf8
}

Write-Host "📦 Starting Backend Server (port 3000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 3

Write-Host "📦 Starting Frontend Server (port 8080)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 5

Write-Host ""
Write-Host "✅ Servers should be starting..." -ForegroundColor Green
Write-Host ""
Write-Host "📍 Access Points:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:8080" -ForegroundColor White
Write-Host "   Backend API: http://localhost:3000/api/v1" -ForegroundColor White
Write-Host "   Health Check: http://localhost:3000/health" -ForegroundColor White
Write-Host ""
Write-Host "⏳ Wait a few seconds for servers to fully start..." -ForegroundColor Yellow
Write-Host "   Check the terminal windows for any errors" -ForegroundColor Yellow
Write-Host ""
