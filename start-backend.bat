@echo off
echo ========================================
echo Hospital Resource Management System
echo Backend Setup Script
echo ========================================
echo.

cd server

echo [1/5] Installing dependencies...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/5] Generating Prisma Client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo Error: Failed to generate Prisma Client
    pause
    exit /b 1
)

echo.
echo [3/5] Pushing database schema...
call npx prisma db push
if %errorlevel% neq 0 (
    echo Error: Failed to push database schema
    pause
    exit /b 1
)

echo.
echo [4/5] Seeding database with sample data...
call npm run seed
if %errorlevel% neq 0 (
    echo Error: Failed to seed database
    pause
    exit /b 1
)

echo.
echo [5/5] Starting backend server...
echo.
echo ========================================
echo Backend is ready!
echo Server will start on http://localhost:5000
echo ========================================
echo.
call npm run dev
