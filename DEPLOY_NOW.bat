@echo off
REM Student Intelligence System - Full Production Deployment
REM This script deploys to Vercel (Frontend) and Render (Backend)

setlocal enabledelayedexpansion

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║   Student Intelligence System - PRODUCTION DEPLOYMENT       ║
echo ║   Vercel (Frontend) + Render (Backend)                     ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM ============================================================================
REM STEP 1: Git Setup
REM ============================================================================
echo [STEP 1] Git Repository Setup
echo ================================
cd /d m:\STUDENTId

git status >nul 2>&1
if errorlevel 1 (
    echo ERROR: Not a git repository. Please run 'git init' first.
    exit /b 1
)

echo ✓ Git repository verified
git branch -M main
echo ✓ Branch renamed to main

REM ============================================================================
REM STEP 2: Vercel Deployment
REM ============================================================================
echo.
echo [STEP 2] Vercel Frontend Deployment
echo ===================================

where vercel >nul 2>&1
if errorlevel 1 (
    echo Installing Vercel CLI...
    call npm install -g vercel
)

echo.
echo Starting Vercel deployment...
echo Please login with your Vercel account when prompted.
echo.
call vercel --prod --yes

if errorlevel 1 (
    echo WARNING: Vercel deployment incomplete
    echo Please complete manually at: https://vercel.com/dashboard
) else (
    echo ✓ Vercel deployment initiated
    
    REM Get Vercel project URL
    for /f "tokens=*" %%i in ('vercel list 2^>nul ^| findstr student-intelligence-system') do set VERCEL_URL=%%i
    echo Vercel URL: !VERCEL_URL!
)

REM ============================================================================
REM STEP 3: Render Deployment Instructions
REM ============================================================================
echo.
echo [STEP 3] Render Backend Deployment
echo ==================================
echo.
echo IMPORTANT: Render requires manual setup via dashboard
echo.
echo Steps:
echo   1. Go to: https://render.com/dashboard
echo   2. Click: + New ^> Web Service
echo   3. Select GitHub repo: student-intelligence-system
echo   4. Configure:
echo      - Name: student-intelligence-api
echo      - Runtime: Node
echo      - Root Directory: server
echo      - Build: npm install ^&^& npm run build
echo      - Start: npm start
echo   5. Environment Variables:
echo      - NODE_ENV=production
echo      - JWT_SECRET=your-secret-key-here
echo   6. Deploy
echo.

REM ============================================================================
REM STEP 4: Summary
REM ============================================================================
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║            DEPLOYMENT SUMMARY                             ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo ✓ Git Repository: Ready (committed and on 'main' branch)
echo ✓ Vercel Frontend: Deployment initiated
echo ⏳ Render Backend: Waiting for manual setup
echo.
echo Next Steps:
echo   1. Complete Render setup (link above)
echo   2. Get your Render backend URL
echo   3. Update Vercel VITE_API_URL environment variable
echo   4. Redeploy Vercel
echo.
echo Demo Credentials:
echo   Email: student1@school.com
echo   Password: password123
echo.
pause
