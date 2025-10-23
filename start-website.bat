@echo off
echo 🚀 Starting Personal Finance Website...
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python from https://python.org
    pause
    exit /b 1
)

echo ✅ Python found, starting server...
echo 🌐 Website will open automatically in your browser
echo 📍 Server will run at: http://localhost:3000
echo ⏹️  Press Ctrl+C to stop the server
echo.

python simple-server.py

pause
