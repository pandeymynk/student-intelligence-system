# 🚀 PRODUCTION DEPLOYMENT - STEP BY STEP GUIDE

## Prerequisites

- GitHub account: https://github.com
- Vercel account (free): https://vercel.com
- Render account (free): https://render.com

---

## PART A: GitHub Setup (5 minutes)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `student-intelligence-system`
   - **Description**: Student Intelligence System - Full-stack education platform
   - **Public** (recommended for deployment)
3. Click **Create repository**
4. **Copy the HTTPS URL** (looks like: `https://github.com/YOUR_USERNAME/student-intelligence-system.git`)

### Step 2: Push Code to GitHub

Open PowerShell in `m:\STUDENTId` and run:

```powershell
# Replace YOUR_USERNAME with your actual GitHub username
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/student-intelligence-system.git
git branch -M main
git push -u origin main
```

**Expected output:**

```
Enumerating objects: 13600+, done.
...
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

✅ **GitHub Setup Complete!**

---

## PART B: Vercel Frontend Deployment (10 minutes)

### Step 1: Install Vercel CLI

```powershell
npm install -g vercel
```

### Step 2: Deploy to Vercel

```powershell
cd m:\STUDENTId
vercel --prod
```

**Answer the prompts:**

- `? Set up and deploy "m:\STUDENTId"?` → **y**
- `? Which scope should we deploy to?` → Your account
- `? Link to existing project?` → **N**
- `? What's your project's name?` → **student-intelligence-system**
- `? In which directory is your code located?` → **.**
- `? Auto-detected project settings for Vite` → **y**
- `? Build Command:` → **npm run build** (or leave default)
- `? Output Directory:` → **dist** (or leave default)

### Step 3: Wait for Deployment

Vercel will build and deploy. Once complete, you'll see:

```
✨  Deployment complete!
🔍 Inspect: https://vercel.com/...
👁  Preview: https://student-intelligence-system.vercel.app
```

**Save this URL!** This is your frontend.

✅ **Vercel Setup Complete!**

---

## PART C: Render Backend Deployment (10 minutes)

### Step 1: Go to Render Dashboard

1. Go to https://render.com/dashboard
2. Click **+ New** → **Web Service**

### Step 2: Connect GitHub

1. Click **Connect GitHub account** (if not already connected)
2. Search for `student-intelligence-system`
3. Click **Connect**

### Step 3: Configure Web Service

Fill in these fields:

| Field              | Value                          |
| ------------------ | ------------------------------ |
| **Name**           | `student-intelligence-api`     |
| **Runtime**        | Node                           |
| **Branch**         | main                           |
| **Build Command**  | `npm install && npm run build` |
| **Start Command**  | `npm start`                    |
| **Root Directory** | `server`                       |

### Step 4: Add Environment Variables

Click **Advanced** → **Add Environment Variable**

**Variable 1:**

- **Key**: `NODE_ENV`
- **Value**: `production`

**Variable 2:**

- **Key**: `JWT_SECRET`
- **Value**: `your-super-secret-jwt-key-change-this-in-production-12345`

### Step 5: Deploy

Click **Create Web Service**

Wait for build (~2-3 minutes). Once deployed, you'll see:

```
✔ Build successful
✔ Deployed to: https://student-intelligence-api.onrender.com
```

**Save this URL!** This is your backend.

✅ **Render Setup Complete!**

---

## PART D: Connect Frontend to Backend (5 minutes)

### Step 1: Update Vercel Environment Variables

1. Go to https://vercel.com/dashboard
2. Click your **student-intelligence-system** project
3. Go to **Settings** → **Environment Variables**
4. Click **Add New**

**Variable:**

- **Name**: `VITE_API_URL`
- **Value**: `https://student-intelligence-api.onrender.com` (your Render URL)
- **Environments**: Production, Preview, Development
- Click **Add**

### Step 2: Redeploy Frontend

1. Go to **Deployments** tab
2. Find the latest deployment
3. Click **Redeploy** (three dots menu)
4. Wait for build to complete

✅ **Connection Complete!**

---

## PART E: Verification (5 minutes)

### Step 1: Test Frontend

1. Open https://student-intelligence-system.vercel.app
2. Should see login page (beautiful dark theme)
3. Click **Auto-fill Demo Credentials**
4. Click **Login**

### Step 2: Test Backend API

Open in browser or curl:

```
https://student-intelligence-api.onrender.com/health
```

Should respond with: `{ "status": "ok" }`

### Step 3: Test Full Integration

1. Login with credentials:
   - Email: `student1@school.com`
   - Password: `password123`
2. Navigate to Student Dashboard
3. Verify data loads from API (Growth Score, subject bars, etc.)
4. Open DevTools (F12) → Network tab
5. Verify API calls show responses from `student-intelligence-api.onrender.com`

✅ **Full Production System Live!**

---

## 🎉 Your Live URLs

| Component        | URL                                                  |
| ---------------- | ---------------------------------------------------- |
| **Frontend**     | https://student-intelligence-system.vercel.app       |
| **Backend**      | https://student-intelligence-api.onrender.com        |
| **Health Check** | https://student-intelligence-api.onrender.com/health |

---

## 📝 Demo Credentials

**Student Role:**

```
Email: student1@school.com
Password: password123
```

**Parent Role:**

```
Email: parent1@school.com
Password: password123
```

**Counselor Role:**

```
Email: counselor1@school.com
Password: password123
```

**School Admin Role:**

```
Email: admin1@school.com
Password: password123
```

---

## ⚠️ Troubleshooting

| Issue                    | Solution                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| Vercel build fails       | Check `client/package.json` and `client/vite.config.ts` - run `npm run build` locally first |
| Can't login after deploy | Verify `VITE_API_URL` is set in Vercel environment variables and redeploy                   |
| Backend API 500 errors   | Check Render logs for errors; verify `JWT_SECRET` is set                                    |
| CORS errors              | Ensure backend `CORS` headers are configured; already done in `server/src/app.ts`           |
| Slow first load          | Render free tier may spin down; wait 30 seconds then reload                                 |

---

## 🔐 Security Notes

1. **Change JWT_SECRET**: The JWT_SECRET in this guide is a placeholder
   - Generate a strong one: `npm run generate-secret` or use a random string
   - Update in Render environment variables

2. **Use GitHub SSH Keys**: Instead of HTTPS with tokens
   - More secure for CI/CD

3. **Enable Branch Protection**: On GitHub
   - Settings → Branches → Add protection rule
   - Require reviews before merge

---

## 📞 Next Steps

1. **Share URLs** with team
2. **Monitor in Production**: Vercel & Render dashboards
3. **Setup Analytics**: Vercel includes built-in analytics
4. **Add Custom Domain**: Both Vercel & Render support custom domains
5. **Scale When Ready**: Easily upgrade from free to paid tiers

---

**✨ Congratulations! Your Student Intelligence System is now live in production! 🚀**
