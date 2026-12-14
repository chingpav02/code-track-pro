@echo off
title CodeTrack Pro Launcher
echo ============================================
echo   CodeTrack Pro - Starting Your App...
echo ============================================

cd /d "%~dp0"

netstat -ano | findstr ":5176 " | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo Server is already running on http://localhost:5176/
  start "" "http://localhost:5176/"
  exit /b
)

start "CodeTrack Pro Server" cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
start "" "http://localhost:5176/"
