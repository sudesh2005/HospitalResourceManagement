@echo off
echo ========================================
echo Hospital Resource Management System
echo Frontend Setup Script
echo ========================================
echo.

cd client

echo [1/2] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/2] Starting frontend development server...
echo.
echo ========================================
echo Frontend is ready!
echo App will start on http://localhost:5173
echo ========================================
echo.
call npm run dev
