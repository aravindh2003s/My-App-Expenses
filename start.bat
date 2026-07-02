@echo off
echo Installing dependencies and starting My App Expenses (Vite)...
cd /d "%~dp0"
call npm install
npm run dev
pause
