#!/bin/bash

# Student Intelligence System - Quick Deployment to Vercel
# Run this script from the project root directory

echo "🚀 Student Intelligence System - Vercel Deployment"
echo "=================================================="
echo ""

# Check for required tools
if ! command -v git &> /dev/null; then
    echo "❌ Git not found. Please install Git first."
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm first."
    exit 1
fi

echo "✅ All required tools found"
echo ""

# Initialize Git if not already done
if [ ! -d .git ]; then
    echo "📝 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: Student Intelligence System"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already initialized"
fi

echo ""
echo "📦 Installing Vercel CLI..."
npm install -g vercel

echo ""
echo "🔗 Linking to GitHub..."
echo "1. Go to https://github.com/new"
echo "2. Create a new repository named 'student-intelligence-system'"
echo "3. Run the following commands:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/student-intelligence-system.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
read -p "Press Enter once you've pushed to GitHub..."

echo ""
echo "🚀 Deploying to Vercel..."
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📋 Next steps:"
echo "1. Set environment variables in Vercel dashboard"
echo "2. Deploy backend to Render.com (https://render.com)"
echo "3. Update VITE_API_URL in Vercel env vars"
echo ""
echo "📚 Full deployment guide: See VERCEL_DEPLOYMENT_GUIDE.md"
