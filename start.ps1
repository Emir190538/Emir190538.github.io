# GuestPickup Web App Launcher
Write-Host "🚗 Запуск GuestPickup Web App..." -ForegroundColor Cyan
Write-Host ""

# Проверка наличия Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js найден: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js не найден! Пожалуйста, установите Node.js с https://nodejs.org/" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

Write-Host ""

# Установка зависимостей если нужно
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Установка зависимостей..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Запуск приложения
Write-Host "🚀 Запуск приложения..." -ForegroundColor Green
Write-Host "📱 Приложение будет доступно по адресу: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Нажмите Ctrl+C для остановки" -ForegroundColor Yellow
Write-Host ""

npm run dev
