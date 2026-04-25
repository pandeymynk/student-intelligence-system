# 🚀 Complete Setup Guide - Student Intelligence System

## ⚡ Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ installed
- npm 9+ installed  
- PostgreSQL running (or use .env configuration)

---

## 📋 Step-by-Step Setup

### **STEP 1: Setup Server**

```bash
# Navigate to server directory
cd c:\Users\rock9\Downloads\STUDENTId\server

# Install dependencies
npm install

# Generate Prisma Client
npm run prisma:generate

# Run database migrations (creates tables)
npm run migrate

# Seed database with demo data
npm run seed

# Start the backend server (runs on port 5000)
npm run dev
```

**Expected Output:**
```
✓ Prisma Client successfully generated
✓ Database migrated successfully
✓ Seeding database...
  - Created admin@school.com
  - Created student1@example.com
  - Created parent1@example.com
  - Created counselor1@example.com
✓ Seed complete!
Server is running on port 5000
```

⏸️ **Keep this terminal running**

---

### **STEP 2: Setup Client (New Terminal)**

```bash
# Navigate to client directory
cd c:\Users\rock9\Downloads\STUDENTId\client

# Install dependencies
npm install

# Start the frontend dev server (runs on port 5173)
npm run dev
```

**Expected Output:**
```
  VITE v4.4.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## 🧪 Testing the System

### **Open Your Browser**
```
http://localhost:5173/
```

You should see:
- ✅ Modern landing page with "Student Intelligence System"
- ✅ Two prominent login options: "Student Portal" and "School Admin"
- ✅ Features section showing system capabilities
- ✅ Professional footer

---

## 🔐 Login with Demo Credentials

### **Option 1: Login as Student**
Click "Login as Student" button:
```
Email:    student1@example.com
Password: password123
```
You'll be redirected to `/dashboard/student`

### **Option 2: Login as School Admin**
Click "Login as School Admin" button:
```
Email:    admin@school.com
Password: password123
```
You'll be redirected to `/dashboard/school`

### **Option 3: Login as Parent**
Navigate to `/login?role=parent`:
```
Email:    parent1@example.com
Password: password123
```
You'll be redirected to `/dashboard/parent`

### **Option 4: Login as Counselor**
Navigate to `/login?role=counselor`:
```
Email:    counselor1@example.com
Password: password123
```
You'll be redirected to `/dashboard/counselor`

---

## 📊 What You Can Test

### **Student Dashboard**
- View performance/marks
- Check behavioral records
- See recommended skills
- View guidance logs
- Check notifications

### **School Admin Dashboard**
- Manage students
- View performance analytics
- Track behavioral incidents
- Generate reports
- Manage subscriptions

### **Parent Dashboard**
- View child's performance
- Check behavioral records
- View skill development
- See guidance recommendations
- Contact school

### **Counselor Dashboard**
- View student list
- Analyze performance
- Track behavioral issues
- Provide guidance
- View session notes

---

## 🛠️ Troubleshooting

### **Port Already in Use**
```bash
# If port 5000 is in use (backend):
# Option 1: Kill the process using port 5000
# Option 2: Change API_PORT in server/.env to another port (e.g., 5001)
#          And update VITE_API_URL in client/.env to match

# If port 5173 is in use (frontend):
npm run dev -- --port 5174
```

### **Database Connection Error**
Check your `.env` file:
```
DATABASE_URL=postgresql://user:password@localhost:5432/student_intelligence
```

Ensure PostgreSQL is running:
```bash
# On Windows
net start PostgreSQL

# On Mac
brew services start postgresql
```

### **CORS Error**
Ensure backend is running on port 5000:
- Check `server/.env`: `API_PORT=5000`
- Check `client/.env`: `VITE_API_URL=http://localhost:5000`

### **Login Failed**
1. Check backend is running: http://localhost:5000/health
   Should return: `{"success": true, "status": "ok"}`
2. Check credentials: Use demo credentials from above
3. Check console for errors (F12 in browser)

### **No Data Showing**
1. Make sure you ran `npm run seed` in server
2. Check browser console (F12) for API errors
3. Check server logs for database errors
4. Restart both server and client

---

## 🔄 Development Workflow

### **Running Both Simultaneously**

**Terminal 1 - Backend:**
```bash
cd c:\Users\rock9\Downloads\STUDENTId\server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd c:\Users\rock9\Downloads\STUDENTId\client
npm run dev
```

**Terminal 3 - Database Studio (Optional):**
```bash
cd c:\Users\rock9\Downloads\STUDENTId\server
npm run prisma:studio
```
Opens Prisma Studio at http://localhost:5555 to manage data

---

## 📦 Building for Production

### **Build Backend**
```bash
cd server
npm run build
npm start
```

### **Build Frontend**
```bash
cd client
npm run build
npm run preview
```

---

## 🗄️ Database Management

### **View Data in Prisma Studio**
```bash
cd server
npm run prisma:studio
```

### **Reset Database (Delete All Data)**
```bash
cd server
npx prisma db push --skip-generate --force-reset
npm run seed
```

### **Create New Migration**
```bash
cd server
npm run migrate
```

---

## 📝 Key Features Verified

- ✅ **Landing Page**: Modern, professional, engaging design
- ✅ **Dual Login**: Student and School pathways
- ✅ **4 Dashboards**: Student, School Admin, Parent, Counselor
- ✅ **Authentication**: JWT-based with role protection
- ✅ **Database**: PostgreSQL with Prisma ORM
- ✅ **Demo Data**: 6 users, school, performance records
- ✅ **API**: RESTful endpoints for all features
- ✅ **Responsive**: Mobile, tablet, desktop layouts
- ✅ **Modern UI**: Tailwind CSS with professional styling
- ✅ **Error Handling**: Proper error messages and recovery

---

## 🚀 Next Steps

1. ✅ Run the setup commands above
2. ✅ Test login with all 4 demo accounts
3. ✅ Explore each dashboard
4. ✅ Add real data later (replace demo data)
5. ✅ Deploy to production

---

## 📞 Support

**Common Issues:**
- Port conflicts → Change port in .env
- Database not found → Check DATABASE_URL in .env
- Dependencies missing → Run `npm install` in both server and client
- Still not working? → Check console logs (F12 in browser + terminal logs)

---

## 🎉 You're All Set!

The system is fully functional and ready to use. Enjoy exploring the Student Intelligence System!

**Frontend**: http://localhost:5173/  
**Backend**: http://localhost:5000/  
**Database Studio**: http://localhost:5555/
