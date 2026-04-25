# ✅ RENDER BACKEND DEPLOYMENT - QUICK SETUP

## Your GitHub Username: pandeymynk

## Step 1: Create GitHub Repository (1 minute)

Go to: https://github.com/new

Fill in:

- **Repository name**: `student-intelligence-system`
- **Description**: Student Intelligence System - Full-stack education platform
- **Public** (recommended)
- Click **Create repository**

## Step 2: Push Code to GitHub (1 minute)

```powershell
cd m:\STUDENTId
git remote remove origin
git remote add origin https://github.com/pandeymynk/student-intelligence-system.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Render (3 minutes)

1. Go to: https://render.com/dashboard
2. Click: **+ New** → **Web Service**
3. Click: **Connect GitHub account** (if not already connected)
4. Search for: `student-intelligence-system`
5. Click: **Connect**
6. Fill in:
   - **Name**: `student-intelligence-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Root Directory**: `server` ← IMPORTANT
7. Click: **Advanced** and add Environment Variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `your-secret-key-change-this`
8. Click: **Create Web Service**

Wait for deployment (~2-3 minutes).

When complete, you'll see: `https://student-intelligence-api.onrender.com`

## Step 4: Connect Frontend to Backend (2 minutes)

1. Go to: https://vercel.com/dashboard
2. Click: **student-intelligence-system**
3. Go to: **Settings** → **Environment Variables**
4. Add:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://student-intelligence-api.onrender.com`
5. Go to: **Deployments** tab
6. Click **Redeploy** on latest deployment

## ✅ DONE!

Your live link:

```
https://student-intelligence-system-six.vercel.app
```

Demo Credentials:

- Email: `student1@school.com`
- Password: `password123`
