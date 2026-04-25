# 🚀 Frontend Startup & Testing Guide

**Status**: Complete Verification Checklist  
**Date**: March 29, 2024

---

## 📋 STEP-BY-STEP SETUP

### **STEP 1: Start Backend (Terminal 1)**

```bash
cd c:\Users\rock9\Downloads\STUDENTId\server
npm run migrate
npm run seed
npm run dev
```

**✅ Expected Output**:
```
Server is running on port 5000
Environment: development
Health check: GET http://localhost:5000/health
```

**Wait until you see**: `Server is running on port 5000`

⏸️ Keep this terminal open

---

### **STEP 2: Start Frontend (Terminal 2 - New Terminal)**

```bash
cd c:\Users\rock9\Downloads\STUDENTId\client
npm install
npm run dev
```

**✅ Expected Output**:
```
VITE v4.4.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**Copy this**: `http://localhost:5173/`

⏸️ Keep this terminal open

---

### **STEP 3: Open in Browser**

Click link or paste: `http://localhost:5173/`

---

## 🧪 VERIFICATION CHECKLIST

### **1️⃣ Landing Page**

**URL**: `http://localhost:5173/`

**What you should see**:
- [ ] Logo/Brand: "SIS - Student Intelligence System"
- [ ] Professional header with navigation
- [ ] Hero section with compelling headline
- [ ] Two prominent cards:
  - [ ] "Student Portal" card on left
  - [ ] "School Admin" card on right
- [ ] Feature cards section (6 cards showing capabilities)
- [ ] Statistics section with key metrics
- [ ] Professional footer

**Check Styling**:
- [ ] Blue and indigo color scheme
- [ ] Professional spacing and layout
- [ ] Smooth shadows and gradients
- [ ] Responsive on mobile (press F12, toggle device mode)

**Check Buttons**:
- [ ] "Login as Student" button is clickable
- [ ] "Login as School Admin" button is clickable
- [ ] Hover effects work (buttons change color)

---

### **2️⃣ Student Login**

**URL**: `http://localhost:5173/login?role=student`

**Credentials**:
```
Email:    student1@example.com
Password: password123
```

**What you should see**:
- [ ] Login page loads
- [ ] "Student Login" badge/title displayed
- [ ] Email field visible
- [ ] Password field visible
- [ ] "Login" button visible
- [ ] Demo credentials displayed at bottom
- [ ] Back button to go home

**Test Login**:
1. [ ] Enter email: `student1@example.com`
2. [ ] Enter password: `password123`
3. [ ] Click "Login" button
4. [ ] See loading indicator (spinner)
5. [ ] Redirects to `/dashboard/student`

**If fails**:
- [ ] Check backend is running (http://localhost:5000/health should work)
- [ ] Check console (F12 → Console tab) for errors
- [ ] Look for error message on page

---

### **3️⃣ Student Dashboard**

**URL**: `http://localhost:5173/dashboard/student`

**What you should see**:
- [ ] Header with logo and navigation
- [ ] Student name displayed (should be student1)
- [ ] Sidebar menu with options:
  - [ ] Overview
  - [ ] Marks
  - [ ] Behavior
  - [ ] Skills
  - [ ] Guidance
  - [ ] Logout

**Overview Section** (default page):
- [ ] Welcome message with student name
- [ ] Performance metrics cards:
  - [ ] Overall Performance percentage
  - [ ] Attendance percentage
  - [ ] Skills progress
- [ ] Recent Marks table showing:
  - [ ] Subject names
  - [ ] Marks obtained
  - [ ] Percentages
- [ ] Behavioral summary
- [ ] Recommended skills list
- [ ] Action buttons for each section

**Check Functionality**:
- [ ] Click "Marks" → Shows mark records
- [ ] Click "Behavior" → Shows behavior records
- [ ] Click "Skills" → Shows skill assessments
- [ ] Click "Guidance" → Shows guidance recommendations
- [ ] All data loads (check loading states)
- [ ] No console errors (F12 → Console)

---

### **4️⃣ Logout & School Admin Login**

**Click Logout** in sidebar

**Redirects to**: `/login`

**Then click**: "Login as School Admin" OR navigate to `/login?role=school`

**Credentials**:
```
Email:    admin@school.com
Password: password123
```

**Login same as before**:
1. [ ] Enter email
2. [ ] Enter password
3. [ ] Click Login
4. [ ] Should redirect to `/dashboard/school`

---

### **5️⃣ School Admin Dashboard**

**URL**: `http://localhost:5173/dashboard/school`

**What you should see**:
- [ ] Header with logo
- [ ] Sidebar menu with options:
  - [ ] Overview
  - [ ] Students
  - [ ] Performance Analytics
  - [ ] Behavior Tracking
  - [ ] Reports
  - [ ] Settings
  - [ ] Logout

**Overview Section** (default):
- [ ] School overview stats:
  - [ ] Total Students count
  - [ ] Average Performance %
  - [ ] Behavior Incidents count
- [ ] Student list table showing:
  - [ ] Student names
  - [ ] Grades/Performance
  - [ ] Status (Active/Inactive)
- [ ] Quick action buttons

**Check Functionality**:
- [ ] Click "Students" → Lists all students
- [ ] Click "Performance Analytics" → Shows charts/analytics
- [ ] Click "Behavior Tracking" → Shows incident tracking
- [ ] All sections load without errors

---

### **6️⃣ Parent Dashboard**

**Logout** and login with:
```
Email:    parent1@example.com
Password: password123
```

**Should redirect to**: `/dashboard/parent`

**What you should see**:
- [ ] Parent dashboard sidebar
- [ ] Children overview section
- [ ] Child's academic performance
- [ ] Behavior monitoring
- [ ] Skill development
- [ ] Contact school section
- [ ] Notifications

---

### **7️⃣ Counselor Dashboard**

**Logout** and login with:
```
Email:    counselor1@example.com
Password: password123
```

**Should redirect to**: `/dashboard/counselor`

**What you should see**:
- [ ] Counselor dashboard sidebar
- [ ] Student list for counseling
- [ ] Performance analysis section
- [ ] Session tracking
- [ ] Guidance recommendations
- [ ] Analytics

---

## 🔍 TECHNICAL CHECKS

### **Console Errors** (Press F12)

Go to **Console** tab - should see:
- [ ] ✅ No red error messages
- [ ] ✅ No "Cannot find module" errors
- [ ] ✅ No type errors
- [ ] ⚠️ Some warnings are okay

### **Network Requests** (Press F12 → Network)

Reload page and check:
- [ ] [ ] `GET http://localhost:5000/health` → Status 200 ✅
- [ ] `GET http://localhost:5000/auth/me` → Status 200 ✅
- [ ] `GET http://localhost:5000/students/...` → Status 200 ✅
- [ ] No requests to wrong port (5555 or 5001)

### **Performance** (Press F12 → Performance)

Check initial load:
- [ ] [ ] Page loads in < 3 seconds
- [ ] Landing page loads < 1 second
- [ ] Dashboard pages load < 2 seconds
- [ ] No major layout shifts

---

## 🎨 UI/UX VERIFICATION

### **Responsive Design**

Press `F12` to open DevTools, then:

**Mobile View** (375x667):
- [ ] All content visible
- [ ] No horizontal scrolling
- [ ] Sidebar collapses to hamburger menu
- [ ] Buttons are touch-friendly (40px+ size)

**Tablet View** (768x1024):
- [ ] Two-column layout works
- [ ] Charts/tables are readable
- [ ] Navigation sidebar visible

**Desktop View** (1920x1080):
- [ ] Full layout with sidebar
- [ ] Charts fully visible
- [ ] All features accessible

### **Colors & Styling**

- [ ] Primary Blue (#2563eb) for main elements
- [ ] Secondary Indigo (#4f46e5) for accents
- [ ] Green for positive/success messages
- [ ] Professional gray backgrounds
- [ ] Proper text contrast (readable)
- [ ] Consistent spacing between elements

### **Interactions**

- [ ] Button hover effects work
- [ ] Links have underline on hover
- [ ] Form inputs have focus states (blue border)
- [ ] Smooth page transitions
- [ ] Loading spinners appear while data loads
- [ ] Error messages are visible and readable

---

## 🧪 FEATURE TESTING

### **Authentication**

- [ ] Login with wrong credentials → Error message
- [ ] Login with correct credentials → Success redirect
- [ ] Token stored in localStorage
- [ ] Page refresh keeps login active
- [ ] Logout clears storage and redirects
- [ ] Protected routes redirect to login when not authenticated

### **Data Display**

- [ ] Student data displays correctly
- [ ] Marks table shows student marks
- [ ] Behavior records display
- [ ] Skills show assessment scores
- [ ] Guidance shows recommendations
- [ ] School shows student list
- [ ] Analytics show data

### **Navigation**

- [ ] Sidebar navigation works
- [ ] Links navigate to correct pages
- [ ] Back button works
- [ ] Home link returns to dashboard
- [ ] Current page highlighted in menu

### **Forms** (if any forms present)

- [ ] Form fields accept input
- [ ] Submit button works
- [ ] Validation messages appear
- [ ] Success messages shown on submit

---

## ⚠️ TROUBLESHOOTING

### **If landing page is blank**

```
1. Check console (F12 → Console)
2. Look for red errors
3. Check network tab for failed requests
4. Verify backend is running (http://localhost:5000/health)
5. Try hard refresh (Ctrl+Shift+R)
```

### **If login fails**

```
1. Check credentials (use demo accounts above)
2. Check backend is running
3. Check network requests (F12 → Network)
4. Look for 401/403 errors
5. Check console for error messages
```

### **If dashboard is blank**

```
1. Check console for errors
2. Check network requests to API
3. Verify backend has seeded data
4. Try logout and login again
5. Check localStorage (F12 → Application → Storage)
```

### **If styles look wrong**

```
1. Hard refresh browser (Ctrl+Shift+R)
2. Clear browser cache
3. Check tailwind CSS loaded (Network tab)
4. Check console for CSS errors
```

### **Port already in use**

**Frontend (5173)**:
```bash
npm run dev -- --port 5174
```

**Backend (5000)**:
```
Update server/.env:
API_PORT=5001

Update client/.env:
VITE_API_URL=http://localhost:5001
```

---

## ✅ COMPLETE VERIFICATION CHECKLIST

### **Essential Features** (MUST WORK)
- [ ] Landing page displays
- [ ] Can login with all 4 accounts
- [ ] Student dashboard shows data
- [ ] School dashboard shows students
- [ ] Parent dashboard shows child info
- [ ] Counselor dashboard shows students
- [ ] Logout works
- [ ] No console errors
- [ ] No network 5xx errors

### **Nice to Have** (SHOULD WORK)
- [ ] Responsive design
- [ ] Smooth animations
- [ ] Loading indicators
- [ ] Error messages
- [ ] All sidebar links work
- [ ] Charts/tables display
- [ ] Professional styling

---

## 📊 DEMO DATA

Your system is pre-seeded with:

**Users**:
- Admin: admin@school.com (School Admin)
- Student 1: student1@example.com (Student)
- Student 2: student2@example.com (Student)
- Parent: parent1@example.com (Parent)
- Counselor: counselor1@example.com (Counselor)

**Password**: `password123` (all users)

**School**: 1 school with 2 enrolled students

**Records**:
- Performance records (marks) for students
- Behavior records (incidents/positive)
- Skill test scores
- Guidance logs

---

## 📞 SUPPORT

**If something doesn't work**:

1. **Check documentation**: `COMPLETE_SETUP_GUIDE.md`
2. **Check logs**: Terminal output + F12 console
3. **Check network**: F12 → Network tab
4. **Verify backend**: `http://localhost:5000/health`
5. **Restart services**: Kill terminal, rerun commands

---

## 🎉 SUCCESS CRITERIA

Your system is working perfectly when:

✅ All 4 dashboards load without errors  
✅ Data displays correctly  
✅ Navigation works smoothly  
✅ No red errors in console  
✅ Responsive design works  
✅ Styling looks professional  

---

**Status**: Ready for Testing  
**All Features**: Implemented  
**Expected Result**: ✅ FULLY WORKING

Good luck! 🚀
