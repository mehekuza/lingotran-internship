@echo off
title Lingotran local server (Shopkeeper + Sound Mechanics)
cd /d "%~dp0.."
echo Starting Lingotran (Shopkeeper + Sound Mechanics)...
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org & pause & exit /b)
start "" chrome http://localhost:5500 || start "" http://localhost:5500
node sound-mechanics\server.js
pause
