@echo off
title Hospital Resource Management System - Quick Start
color 0A

echo.
echo ========================================================================
echo                 HOSPITAL RESOURCE MANAGEMENT SYSTEM
echo                          Quick Start Guide
echo ========================================================================
echo.
echo This script will help you set up and run the HRMS application.
echo.
echo IMPORTANT: You need to run BOTH backend and frontend servers.
echo.
echo ========================================================================
echo.

:menu
echo Please choose an option:
echo.
echo [1] Setup and Start Backend Server (Port 5000)
echo [2] Setup and Start Frontend Server (Port 5173)
echo [3] View Login Credentials
echo [4] Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto backend
if "%choice%"=="2" goto frontend
if "%choice%"=="3" goto credentials
if "%choice%"=="4" goto end
goto menu

:backend
echo.
echo ========================================================================
echo                        BACKEND SERVER SETUP
echo ========================================================================
echo.
cd server
echo Step 1: Installing dependencies...
call npm install --legacy-peer-deps
echo.
echo Step 2: Generating Prisma Client...
call npx prisma generate
echo.
echo Step 3: Setting up database...
call npx prisma db push
echo.
echo Step 4: Seeding database with sample data...
call npm run seed
echo.
echo ========================================================================
echo Backend setup complete! Starting server...
echo Server will be available at: http://localhost:5000
echo.
echo KEEP THIS WINDOW OPEN while using the application.
echo ========================================================================
echo.
call npm run dev
goto end

:frontend
echo.
echo ========================================================================
echo                       FRONTEND SERVER SETUP
echo ========================================================================
echo.
cd client
echo Step 1: Installing dependencies...
call npm install
echo.
echo ========================================================================
echo Frontend setup complete! Starting development server...
echo Application will be available at: http://localhost:5173
echo.
echo KEEP THIS WINDOW OPEN while using the application.
echo ========================================================================
echo.
call npm run dev
goto end

:credentials
echo.
echo ========================================================================
echo                         LOGIN CREDENTIALS
echo ========================================================================
echo.
echo After the application starts, you can login with:
echo.
echo Role: Admin
echo Email: admin@hospital.com
echo Password: password123
echo.
echo Role: Doctor
echo Email: dr.smith@hospital.com
echo Password: password123
echo.
echo Role: Nurse
echo Email: nurse@hospital.com
echo Password: password123
echo.
echo Role: Staff
echo Email: staff@hospital.com
echo Password: password123
echo.
echo ========================================================================
echo.
pause
goto menu

:end
echo.
echo Thank you for using HRMS!
echo.
pause
