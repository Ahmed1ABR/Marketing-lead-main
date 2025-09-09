@echo off
echo 🚀 Starting Cybersecurity Landing Page...
echo.

cd cybersecurity-update-15MAY25-v2

echo 📁 Starting local server in: %CD%
echo 🌐 Opening website at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

python -m http.server 8000

pause
