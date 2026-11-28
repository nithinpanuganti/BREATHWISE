@echo off
title BreatheWise - Quality Assurance Test Suite
color 0B

echo ========================================================
echo       BreatheWise - Automated QA Test Suite
echo ========================================================
echo.

cd /d "%~dp0"

echo Running 21-point automated verification suite...
echo.

call npm.cmd test

echo.
pause
