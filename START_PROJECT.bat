@echo off
REM Student Intelligence System - Quick Start Script
REM This script starts both backend and frontend

echo ========================================
echo Student Intelligence System - Startup
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "server" (
    echo ERROR: server directory not found!
    echo Please run this script from the project root directory
    pause
    exit /b 1
)

if not exist "client" (
    echo ERROR: client directory not found!
    echo Please run this script from the project root directory
    pause
    exit /b 1
)

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found! Please install Node.js 18+
    pause
    exit /b 1
)
echo ✓ Node.js found

echo.
echo [2/4] Starting Backend Server (Port 5000)...
echo.
cd server

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo Running migrations and seeding data...
call npm run migrate
call npm run seed

echo.
echo ========================================
echo Backend starting in development mode...
echo ========================================
echo Server will run on: http://localhost:5000
echo.
echo IMPORTANT: Keep this window open!
echo.
start cmd /k "npm run dev"

timeout /t 3

echo.
echo [3/4] Starting Frontend (Port 5173)...
echo.
cd ..\client

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo.
echo ========================================
echo Frontend starting in development mode...
echo ========================================
echo Client will run on: http://localhost:5173
echo.

call npm run dev

pause
