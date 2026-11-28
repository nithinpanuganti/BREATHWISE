@echo off
setlocal enabledelayedexpansion
title BreatheWise - Push to GitHub
color 0B

echo ========================================================
echo         BreatheWise - Push to GitHub Repository
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/3] Verifying current branch and status...
git branch -M main
git status -s

echo.
echo [2/3] Current configured remote:
git remote -v

echo.
echo [3/3] Attempting to push to GitHub (branch: main)...
echo.
echo If this is a new repository, ensure you have created it at:
echo https://github.com/new (Name: BREATHWISE or BREATHEWISE)
echo.

git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ========================================================
    echo [NOTICE] Push could not be completed.
    echo.
    echo Common reasons:
    echo 1. The repository does not exist yet on GitHub:
    echo    Please visit: https://github.com/new
    echo    Repository name: BREATHWISE (or BREATHEWISE)
    echo    Choose Public or Private, then click "Create repository".
    echo.
    echo 2. Authentication:
    echo    GitHub will prompt you in your browser or for a Personal Access Token.
    echo ========================================================
) else (
    echo.
    echo [SUCCESS] BreatheWise successfully pushed to GitHub!
)

echo.
pause
