@echo off
title Portfolio Dev Server
color 0A
echo.
echo ========================================
echo Starting Development Server...
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Node.js...
node --version
echo.

echo Checking npm...
npm --version
echo.

echo Installing dependencies if needed...
npm install
echo.

echo.
echo ========================================
echo Starting Vite Dev Server...
echo ========================================
echo.

npm run dev

pause
