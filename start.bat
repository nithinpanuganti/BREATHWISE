@echo off
setlocal enabledelayedexpansion
title BreatheWise - Your Family's Clean-Air Companion
color 0A

echo ========================================================
echo    BreatheWise - Your Family's Clean-Air Companion
echo             PromptWars Competition Edition
echo ========================================================
echo.

cd /d "%~dp0"

REM 1. Verify Node.js is available
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found in your PATH!
    echo Please install Node.js 18+ from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [1/3] Node.js detected:
node -v

REM 2. Check for .env.local
if not exist ".env.local" (
    echo.
    echo [2/3] Creating .env.local from .env.example...
    copy .env.example .env.local >nul
    echo       .env.local created successfully.
) else (
    echo.
    echo [2/3] .env.local already exists.
)

REM 3. Verify node_modules
if not exist "node_modules\" (
    echo.
    echo [3/3] Installing dependencies...
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
) else (
    echo.
    echo [3/3] Dependencies verified.
)

echo.
echo ========================================================
echo   Launching BreatheWise on http://localhost:3000
echo   Press Ctrl + C in this window to stop the server.
echo ========================================================
echo.

start "" http://localhost:3000 2>nul

call npm.cmd run dev
pause
