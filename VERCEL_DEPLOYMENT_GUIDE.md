# Student Intelligence System - Vercel Deployment Guide

## 🚀 Deployment Overview

You have two deployment options:

### **Option 1: Frontend Only (Recommended for Quick Deployment)**

- Deploy React frontend to Vercel
- Keep backend running locally or on a separate service
- Fastest to get live

### **Option 2: Full Stack Deployment**

- Frontend on Vercel
- Backend on Render.com, Railway.app, or Heroku
- Fully managed solution

---

## 📋 Prerequisites

1. **Vercel Account** - Sign up at [vercel.com](https://vercel.com)
2. **GitHub Account** - Push your code to GitHub
3. **Git installed** on your machine
4. **Node.js 18+** installed

---

## 🔧 Option 1: Deploy Frontend Only to Vercel

### Step 1: Prepare the Project

```bash
cd m:\STUDENTId
git init
git add .
git commit -m "Initial commit: Student Intelligence System"
```

### Step 2: Push to GitHub

1. Create a new GitHub repository at [github.com/new](https://github.com/new)
2. Name it: `student-intelligence-system`
3. Run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/student-intelligence-system.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

#### Method A: Using Vercel CLI

```bash
npm install -g vercel
cd m:\STUDENTId
vercel
```

Follow the prompts:

- Link to existing project? → No
- Set project name → `student-intelligence-system`
- Framework preset → Vite
- Root directory → `./client`

#### Method B: Using Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Select your GitHub repository
4. Configure:
   - **Framework**: Vite
   - **Root Directory**: `./client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click "Deploy"

### Step 4: Set Environment Variables

1. Go to your Vercel project dashboard
2. Settings → Environment Variables
3. Add:
   ```
   VITE_API_URL=https://your-backend-url.com
   ```

### Step 5: Configure Backend URL

Once backend is deployed (see Option 2), update `VITE_API_URL` to point to your backend.

---

## 🌐 Option 2: Deploy Backend to Render.com (Recommended)

### Step 1: Prepare Backend

Update `server/src/index.ts` to ensure it uses `process.env.PORT`:

```typescript
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
```

### Step 2: Create Render.com Account

1. Sign up at [render.com](https://render.com)
2. Connect your GitHub account

### Step 3: Create New Web Service

1. Dashboard → New → Web Service
2. Select your GitHub repository
3. Configure:
   - **Name**: `student-intelligence-api`
   - **Root Directory**: `server`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Node
   - **Region**: Auto (or closest to you)

### Step 4: Set Environment Variables

In Render dashboard, add:

```
NODE_ENV=production
API_PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_in_production
```

### Step 5: Deploy

Click "Create Web Service" and Render will auto-deploy from GitHub.

---

## 🔄 Complete Deployment Checklist

### Frontend (Vercel)

- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Build command configured
- [ ] Environment variables set
- [ ] `VITE_API_URL` points to backend
- [ ] Custom domain configured (optional)

### Backend (Render or Alternative)

- [ ] Code pushed to GitHub
- [ ] Render project created
- [ ] Build command configured
- [ ] Start command configured
- [ ] Environment variables set
- [ ] Auto-deploy on push enabled

### Post-Deployment

- [ ] Frontend loads without errors
- [ ] API calls work correctly
- [ ] Authentication flow works
- [ ] All dashboards accessible
- [ ] No CORS errors

---

## 🔐 Environment Variables Checklist

### Frontend (.env for Vercel)

```
VITE_API_URL=https://your-backend-on-render.onrender.com
```

### Backend (.env for Render)

```
NODE_ENV=production
API_PORT=5000
LOG_LEVEL=INFO
JWT_SECRET=your_production_jwt_secret_here
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
REDIS_URL=redis://default:password@render-redis-host:6379
DATABASE_URL=postgresql://user:password@host:5432/dbname
```

---

## 🐛 Troubleshooting

### Build Fails on Vercel

**Issue**: "Cannot find module 'vite'"
**Solution**:

```bash
cd m:\STUDENTId\client
npm install
```

### CORS Errors

**Issue**: "Access to XMLHttpRequest blocked by CORS"
**Solution**:

1. Verify `VITE_API_URL` in Vercel env vars
2. Check backend CORS configuration
3. Ensure backend server is running

### API Calls Failing

**Issue**: "Failed to fetch from /auth/login"
**Solution**:

1. Check if backend URL is correct
2. Verify backend is deployed and running
3. Check network tab in browser DevTools
4. Verify API endpoint exists on backend

### Database Connection Failed

**Issue**: "Error connecting to database"
**Solution**:

- For mock data: No database needed (works as-is)
- For production: Set `DATABASE_URL` in Render env vars
- Connect to PostgreSQL instance (Render, Railway, or Supabase)

---

## 📊 Deployment URLs

After deployment:

- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-api.onrender.com`

---

## 🚀 Quick Start Deployment Script

For fastest deployment, run this from the project root:

```bash
# 1. Initialize git and push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/student-intelligence-system.git
git push -u origin main

# 2. Deploy frontend to Vercel
vercel --prod

# 3. Note the Vercel URL, then deploy backend to Render
# (Go to render.com and follow the manual steps above)

# 4. Update VITE_API_URL in Vercel env vars with Render backend URL
# (vercel env add VITE_API_URL https://your-api.onrender.com)
```

---

## 📱 Testing Live Deployment

After both are deployed:

1. Visit your Vercel frontend URL
2. Login with demo credentials:
   ```
   Email: student1@example.com
   Password: password123
   ```
3. Verify all dashboards load and data displays
4. Test API calls in browser DevTools Network tab

---

## 📞 Support

If you encounter issues:

1. Check Vercel logs: Dashboard → Deployments → Logs
2. Check Render logs: Dashboard → Logs
3. Use browser DevTools Network tab to debug API calls
4. Verify all environment variables are set correctly

---

## ✅ Next Steps

1. Deploy frontend to Vercel (takes ~2-3 minutes)
2. Deploy backend to Render (takes ~5-10 minutes)
3. Test live application
4. Share URLs with stakeholders
5. Configure custom domains (optional)
6. Set up analytics and monitoring (optional)

Good luck with your deployment! 🎉
