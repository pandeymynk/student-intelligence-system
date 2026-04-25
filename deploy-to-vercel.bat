@echo off
REM Student Intelligence System - Quick Deployment to Vercel (Windows)
REM Run this script from the project root directory

echo.
echo ========================================================
echo 🚀 Student Intelligence System - Vercel Deployment
echo ========================================================
echo.

REM Check for required tools
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Git not found. Please install Git first.
    pause
    exit /b 1
)

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)

where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm not found. Please install npm first.
    pause
    exit /b 1
)

echo ✅ All required tools found
echo.

REM Initialize Git if not already done
if not exist .git (
    echo 📝 Initializing Git repository...
    git init
    git add .
    git commit -m "Initial commit: Student Intelligence System"
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already initialized
)

echo.
echo 📦 Installing Vercel CLI globally...
npm install -g vercel

echo.
echo 🔗 Setting up GitHub repository...
echo.
echo 1. Go to https://github.com/new
echo 2. Create a new repository named 'student-intelligence-system'
echo 3. Run the following commands in your terminal:
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/student-intelligence-system.git
echo    git branch -M main
echo    git push -u origin main
echo.
pause

echo.
echo 🚀 Deploying to Vercel...
echo.
call vercel --prod

echo.
echo ✅ Deployment complete!
echo.
echo 📋 Next steps:
echo 1. Set environment variables in Vercel dashboard
echo 2. Deploy backend to Render.com (https://render.com)
echo 3. Update VITE_API_URL in Vercel env vars
echo.
echo 📚 Full deployment guide: See VERCEL_DEPLOYMENT_GUIDE.md
echo.
pause
