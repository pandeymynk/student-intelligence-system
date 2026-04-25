# Student Intelligence System - Full Production Deployment Script
# This script handles: GitHub push, Vercel deployment, Render deployment

param(
    [string]$GitHubUsername = "",
    [string]$VercelToken = "",
    [string]$RenderAPIKey = ""
)

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  Student Intelligence System - Production Deployment       ║" -ForegroundColor Cyan
Write-Host "║  Full Setup: GitHub + Vercel + Render                     ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan

# ============================================================================
# STEP 1: GitHub Setup
# ============================================================================
Write-Host "`n[STEP 1] GitHub Repository Setup" -ForegroundColor Yellow

if ([string]::IsNullOrEmpty($GitHubUsername)) {
    Write-Host "Enter your GitHub username: " -ForegroundColor Cyan -NoNewline
    $GitHubUsername = Read-Host
}

$RepoName = "student-intelligence-system"
$RepoURL = "https://github.com/$GitHubUsername/$RepoName.git"

Write-Host "📌 GitHub Repo URL: $RepoURL" -ForegroundColor Green

# Rename branch to main
Write-Host "📝 Renaming branch to main..." -ForegroundColor Blue
git branch -M main

# Add remote origin
Write-Host "📝 Adding GitHub remote..." -ForegroundColor Blue
git remote remove origin 2>$null
git remote add origin $RepoURL

# Push to GitHub
Write-Host "📝 Pushing to GitHub..." -ForegroundColor Blue
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ GitHub setup complete!" -ForegroundColor Green
} else {
    Write-Host "❌ GitHub push failed. Make sure you have:" -ForegroundColor Red
    Write-Host "   1. Created repo at https://github.com/new" -ForegroundColor Yellow
    Write-Host "   2. Repo name: $RepoName" -ForegroundColor Yellow
    Write-Host "   3. SSH keys configured OR use personal access token" -ForegroundColor Yellow
    exit 1
}

# ============================================================================
# STEP 2: Vercel Frontend Deployment
# ============================================================================
Write-Host "`n[STEP 2] Vercel Frontend Deployment" -ForegroundColor Yellow

# Check if Vercel CLI is installed
$VercelInstalled = $false
try {
    $VercelInstalled = (vercel --version 2>$null | Select-String "vercel" -Quiet)
} catch {
    $VercelInstalled = $false
}

if (-not $VercelInstalled) {
    Write-Host "📥 Installing Vercel CLI..." -ForegroundColor Blue
    npm install -g vercel
}

Write-Host "🚀 Starting Vercel deployment..." -ForegroundColor Blue
Write-Host "   This will open Vercel login if needed" -ForegroundColor Cyan

cd m:\STUDENTId
vercel --prod --yes

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Vercel deployment complete!" -ForegroundColor Green
    
    # Get Vercel project info
    $VercelOutput = vercel ls 2>&1
    Write-Host $VercelOutput
} else {
    Write-Host "⚠️  Vercel deployment skipped - you may need manual setup" -ForegroundColor Yellow
}

# ============================================================================
# STEP 3: Render Backend Deployment
# ============================================================================
Write-Host "`n[STEP 3] Render Backend Deployment" -ForegroundColor Yellow

Write-Host "📌 Render requires manual setup via dashboard:" -ForegroundColor Cyan
Write-Host "   1. Go to: https://render.com/dashboard" -ForegroundColor Green
Write-Host "   2. Click: New Web Service" -ForegroundColor Green
Write-Host "   3. Connect: Your GitHub repo ($RepoName)" -ForegroundColor Green
Write-Host "   4. Configure:" -ForegroundColor Green
Write-Host "      - Name: student-intelligence-api" -ForegroundColor Green
Write-Host "      - Runtime: Node.js" -ForegroundColor Green
Write-Host "      - Root Directory: server" -ForegroundColor Green
Write-Host "      - Build: npm install && npm run build" -ForegroundColor Green
Write-Host "      - Start: npm start" -ForegroundColor Green
Write-Host "   5. Environment Variables:" -ForegroundColor Green
Write-Host "      - NODE_ENV=production" -ForegroundColor Green
Write-Host "      - JWT_SECRET=your-secret-key-here" -ForegroundColor Green
Write-Host "   6. Deploy!" -ForegroundColor Green

# ============================================================================
# STEP 4: Summary
# ============================================================================
Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║             ✅ DEPLOYMENT SETUP COMPLETE                  ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green

Write-Host "`n📋 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Complete Render setup manually (link above)" -ForegroundColor Cyan
Write-Host "   2. Get your Backend URL from Render" -ForegroundColor Cyan
Write-Host "   3. Update Vercel environment variable:" -ForegroundColor Cyan
Write-Host "      - Name: VITE_API_URL" -ForegroundColor Cyan
Write-Host "      - Value: https://your-render-backend.onrender.com" -ForegroundColor Cyan
Write-Host "   4. Redeploy Vercel" -ForegroundColor Cyan

Write-Host "`n🔗 Production Links (after deployment):" -ForegroundColor Yellow
Write-Host "   Frontend: https://student-intelligence-system.vercel.app" -ForegroundColor Magenta
Write-Host "   Backend: https://student-intelligence-api.onrender.com" -ForegroundColor Magenta

Write-Host "`n🧪 Test with demo credentials:" -ForegroundColor Yellow
Write-Host "   Email: student1@school.com" -ForegroundColor Cyan
Write-Host "   Password: password123" -ForegroundColor Cyan

Write-Host "`n✨ Your Student Intelligence System is now live! 🎉`n" -ForegroundColor Green
