# 🚀 RENDER BACKEND DEPLOYMENT - COMPLETE GUIDE

## ✅ What's Ready

- GitHub repository: https://github.com/pandeymynk/student-intelligence-system
- Backend code: Committed and production-ready in `server/` folder
- render.yaml: Configured with all needed settings

---

## 📋 DEPLOY TO RENDER (5 minutes)

### Step 1: Create Render Account

1. Go to: https://render.com
2. Click **Get Started** (or login if you have account)
3. Sign up with GitHub account (recommended)

### Step 2: Create Web Service

1. Go to: https://dashboard.render.com
2. Click **+ New** in top right
3. Select **Web Service**

### Step 3: Connect GitHub Repository

1. Click **Connect GitHub account** (if not already connected)
2. Search for: `student-intelligence-system`
3. Click the repo to select it
4. Click **Connect**

### Step 4: Configure Deployment

Fill in these fields:

| Field             | Value                          |
| ----------------- | ------------------------------ |
| **Name**          | `student-intelligence-api`     |
| **Environment**   | Node                           |
| **Region**        | Oregon (recommended)           |
| **Branch**        | main                           |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start`                    |

### Step 5: Important - Set Root Directory

Click **Advanced** and set:

- **Root Directory**: `server`

This tells Render where the Node.js app is located.

### Step 6: Add Environment Variables

In the same **Advanced** section, add two variables:

**Variable 1:**

- Key: `NODE_ENV`
- Value: `production`
- Scope: Build and Runtime

**Variable 2:**

- Key: `JWT_SECRET`
- Value: `your-super-secret-jwt-key-12345-change-in-production`
- Scope: Build and Runtime

### Step 7: Deploy

1. Scroll to bottom
2. Click **Create Web Service**
3. Wait for deployment (2-3 minutes)

### ✅ Success!

Once deployed, Render will show your URL:

```
https://student-intelligence-api.onrender.com
```

**Write this down!** You'll need it next.

---

## 🔗 Update Frontend with Backend URL

Once your Render backend is deployed:

### Step 1: Get Backend URL

From Render dashboard, copy your service URL (e.g., `https://student-intelligence-api.onrender.com`)

### Step 2: Update Vercel Environment Variables

1. Go to: https://vercel.com/dashboard
2. Click: **student-intelligence-system** project
3. Go to: **Settings** tab
4. Click: **Environment Variables**
5. Add new variable:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://student-intelligence-api.onrender.com`
   - **Environments**: Check all (Production, Preview, Development)
6. Click **Add**

### Step 3: Redeploy Frontend

1. Go to: **Deployments** tab
2. Find the latest deployment
3. Click the **...** menu → **Redeploy**
4. Wait for build (~1 minute)

---

## ✅ EVERYTHING IS NOW LIVE!

### Your Production Links:

**Frontend (Vercel):**

```
https://student-intelligence-system-six.vercel.app
```

**Backend (Render):**

```
https://student-intelligence-api.onrender.com
```

---

## 🧪 Test It

### 1. Open Frontend

Go to: https://student-intelligence-system-six.vercel.app

### 2. Login with Demo Credentials

```
Email: student1@school.com
Password: password123
```

### 3. Navigate Dashboards

- Student Dashboard
- Parent Dashboard
- Counselor Dashboard
- School Admin Dashboard

### 4. Check DevTools (F12 → Network)

- Verify API calls go to `student-intelligence-api.onrender.com`
- Verify no CORS errors

---

## 📊 Deployment Status

| Component    | Platform | Status  | URL                                                |
| ------------ | -------- | ------- | -------------------------------------------------- |
| **Frontend** | Vercel   | ✅ LIVE | https://student-intelligence-system-six.vercel.app |
| **Backend**  | Render   | ✅ LIVE | https://student-intelligence-api.onrender.com      |

---

## 🎯 Demo Credentials (Test All Roles)

**Student:**

- Email: `student1@school.com`
- Password: `password123`

**Parent:**

- Email: `parent1@school.com`
- Password: `password123`

**Counselor:**

- Email: `counselor1@school.com`
- Password: `password123`

**School Admin:**

- Email: `admin1@school.com`
- Password: `password123`

---

## 🔒 Security Tips

1. **Change JWT_SECRET**: The one in Render is a placeholder
   - Use a strong random string (30+ characters)
   - Update in Render environment variables

2. **Monitor Logs**: Render dashboard shows real-time logs
   - Check for errors after deployment

3. **Scale When Needed**: Free tier is generous
   - Upgrade to paid when you need persistence

---

## ⏱️ Total Deployment Time: ~10 minutes

1. Render setup: 5 min
2. Vercel environment variable: 2 min
3. Redeploy Vercel: 1 min
4. Test: 2 min

---

## 🎉 You're Live!

**Your complete production system is now deployed!**

**Share these links:**

- Frontend: https://student-intelligence-system-six.vercel.app
- GitHub: https://github.com/pandeymynk/student-intelligence-system
