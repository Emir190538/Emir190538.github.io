@echo off
echo 🚗 Запуск GuestPickup Web App...
echo.

REM Проверка наличия Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js не найден! Пожалуйста, установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js найден
echo.

REM Установка зависимостей если нужно
if not exist "node_modules" (
    echo 📦 Установка зависимостей...
    npm install
    echo.
)

REM Запуск приложения
echo 🚀 Запуск приложения...
echo 📱 Приложение будет доступно по адресу: http://localhost:3000
echo.
echo Нажмите Ctrl+C для остановки
echo.

npm run dev
