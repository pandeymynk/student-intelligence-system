# 🚀 QUICK START: Deploy to Vercel in 5 Minutes

## For Windows Users

### Step 1: Run the deployment script

```
deploy-to-vercel.bat
```

### Step 2: Connect GitHub

Follow the prompts in the script to:

1. Create a GitHub repository
2. Push your code to GitHub
3. Link it to Vercel

### Step 3: Deploy

The script will automatically deploy your frontend to Vercel.

---

## For Mac/Linux Users

### Step 1: Make script executable

```bash
chmod +x deploy-to-vercel.sh
```

### Step 2: Run the deployment script

```bash
./deploy-to-vercel.sh
```

### Step 3: Follow the prompts

The script guides you through:

1. Git initialization
2. GitHub setup
3. Vercel deployment

---

## Manual Deployment (All Platforms)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Initialize Git (if not done)

```bash
git init
git add .
git commit -m "Initial commit: Student Intelligence System"
```

### Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. Create repo named `student-intelligence-system`
3. Run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/student-intelligence-system.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Vercel

```bash
vercel --prod
```

When prompted:

- Set project name: `student-intelligence-system`
- Root directory: `.`
- Framework: Vite
- Output directory: `client/dist`

### Step 5: Configure Environment Variables

1. Go to https://vercel.com/dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add: `VITE_API_URL` = (leave empty for now, update after backend is deployed)

---

## Deploy Backend to Render.com

### Step 1: Create Render Account

Go to https://render.com and sign up

### Step 2: Connect GitHub

In Render dashboard, connect your GitHub account

### Step 3: Create Web Service

1. Click "New +" → "Web Service"
2. Select your `student-intelligence-system` repository
3. Configure:
   - **Name**: `student-intelligence-api`
   - **Root Directory**: `server`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Node

### Step 4: Add Environment Variables

In Render dashboard, add:

```
NODE_ENV=production
JWT_SECRET=your-secret-key-here-at-least-32-chars
API_PORT=5000
```

### Step 5: Deploy

Click "Create Web Service" and Render will auto-deploy

### Step 6: Get Your Backend URL

Once deployed, Render will give you a URL like:

```
https://your-api.onrender.com
```

---

## Link Frontend to Backend

### Step 1: Update Vercel Environment Variables

1. Go to your Vercel project
2. Settings → Environment Variables
3. Update `VITE_API_URL` to your Render backend URL:
   ```
   VITE_API_URL=https://your-api.onrender.com
   ```

### Step 2: Redeploy Frontend

```bash
vercel --prod
```

---

## ✅ Verify Deployment

### Test Frontend

1. Visit https://your-project.vercel.app
2. Login with demo credentials:
   ```
   Email: student1@example.com
   Password: password123
   ```

### Test API

Open browser DevTools → Network tab

1. Login should show successful POST to API
2. Dashboard loads and shows data
3. No CORS errors

---

## Demo Credentials

```
STUDENT:
Email: student1@example.com
Password: password123

PARENT:
Email: parent1@example.com
Password: password123

COUNSELOR:
Email: counselor1@example.com
Password: password123

SCHOOL ADMIN:
Email: admin@school.com
Password: password123
```

---

## 🔗 Your Live URLs

After deployment:

- **Frontend**: `https://student-intelligence-system.vercel.app`
- **Backend**: `https://student-intelligence-api.onrender.com`

---

## 🐛 Troubleshooting

### Frontend not loading

- Check Vercel logs: Dashboard → Deployments
- Verify build completed without errors
- Check that `VITE_API_URL` is set correctly

### API calls failing

- Check backend is deployed and running on Render
- Verify `VITE_API_URL` in Vercel env vars
- Check browser Console for CORS errors
- Check Render backend logs

### Build failing

- Ensure Node.js 18+ installed locally
- Run `npm install` in both client and server directories
- Check for TypeScript errors: `npm run build` locally first

---

## 📚 Full Documentation

For more details, see `VERCEL_DEPLOYMENT_GUIDE.md`

---

## 🎉 Done!

Your Student Intelligence System is now live on the internet!

Share these URLs:

- Frontend: https://your-project.vercel.app
- Backend API: https://your-api.onrender.com

Your dashboards are:
✅ Landing page
✅ Student dashboard
✅ Parent dashboard
✅ Counselor dashboard
✅ School admin dashboard

All with production-grade UI and complete functionality! 🚀
