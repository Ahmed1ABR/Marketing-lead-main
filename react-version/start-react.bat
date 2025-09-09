@echo off
echo 🚀 Starting React TypeScript Cybersecurity Landing Page...
echo.

cd /d "%~dp0"

echo 📁 Current directory: %CD%
echo.

echo 🔧 Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo 🎯 Starting development server...
echo 🌐 Website will open at: http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause
