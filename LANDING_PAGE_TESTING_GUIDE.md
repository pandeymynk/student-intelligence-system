# Landing Page Verification & Testing Guide

## Quick Start Verification

### Step 1: Verify Files Exist

```bash
# Check that all required files are in place
ls -la client/src/components/LandingPage.tsx
ls -la client/src/pages/LoginPage.tsx
ls -la client/src/App.tsx
ls -la client/src/components/index.ts
```

### Step 2: Verify Code Syntax

```bash
# Check for TypeScript/syntax errors
cd client
npm run build

# OR just check syntax without building
npx tsc --noEmit
```

### Step 3: Start Development Server

```bash
cd client
npm run dev

# Server should start at http://localhost:5173
```

### Step 4: Test in Browser

1. Open browser to `http://localhost:5173/`
2. Should see landing page (not login page)
3. Verify layout looks correct

---

## Manual Testing Checklist

### Navigation Tests

```
Landing Page Routes:
☐ Visit http://localhost:5173/ → See landing page
☐ Click "Login as Student" → Navigates to /login?role=student
☐ Click "Student Login" in header → Navigates to /login?role=student
☐ Click "School Admin" → Navigates to /login?role=school
☐ Click back button on login → Returns to home page /

Feature Links:
☐ Click "Features" in header → Scrolls to #features
☐ Click "Benefits" in header → Scrolls to #benefits
```

### Visual Tests (Desktop)

```
Header:
☐ Logo with "SIS" text visible
☐ Navigation menu visible (Features, Benefits, Login buttons)
☐ Buttons have proper styling
☐ Header is fixed at top

Hero Section:
☐ Headline "Unlock Student Success" visible
☐ "Success" has gradient text effect
☐ Subheadline text visible
☐ Two buttons visible
☐ Animated icon visible on right
☐ Gradient background visible

Dual Login Cards:
☐ Two cards side-by-side
☐ Student card on left (blue theme)
☐ School admin card on right (indigo theme)
☐ BookOpen icon on student card
☐ Building2 icon on school card
☐ 4 bullet points on each card
☐ Buttons with correct colors

Features Section:
☐ 6 feature cards visible
☐ 3 columns on desktop
☐ Each card has icon, title, description
☐ All 6 cards: Analytics, Goals, Insights, Collab, Skills, Career

Stats Section:
☐ 4 stats displayed (500+, 50K+, 92%, 24/7)
☐ Blue-indigo gradient background
☐ White text
☐ Layout is 4-column

CTA Section:
☐ Headline "Ready to Get Started?"
☐ Description text
☐ Two buttons side-by-side

Footer:
☐ Dark background (gray-900)
☐ 4 column layout
☐ All links visible
☐ Copyright at bottom
```

### Visual Tests (Mobile - 375px)

```
Header:
☐ Logo visible
☐ Login button visible
☐ Admin button visible
☐ Compact layout

Hero Section:
☐ Headline readable
☐ Text centered
☐ Buttons stacked vertically
☐ Icon visible below (or hidden gracefully)

Dual Cards:
☐ Student card full width
☐ School card full width (below student)
☐ Buttons full width
☐ Text readable

Features:
☐ Single column layout
☐ Cards full width
☐ Text readable

Stats:
☐ Stacked vertically
☐ Readable on mobile

CTA:
☐ Buttons stacked
☐ Readable layout

Footer:
☐ Single column
☐ All links readable
```

### Visual Tests (Tablet - 768px)

```
Header:
☐ Full navigation visible
☐ All buttons visible

Dual Cards:
☐ Two cards side-by-side

Features:
☐ 2 column layout
☐ 3 rows of 2 cards

Stats:
☐ 2x2 grid or full-width
```

### Hover Effect Tests

```
Buttons:
☐ Buttons scale up slightly on hover
☐ Shadow increases on hover
☐ Color deepens on hover
☐ Smooth transition (not instant)

Cards:
☐ Cards scale up on hover
☐ Shadow increases
☐ Background gradient appears
☐ Border color changes

Links:
☐ Text color changes to blue on hover
☐ Underline appears (if applicable)
```

### Interaction Tests

```
Buttons:
☐ Student login buttons work
☐ School admin buttons work
☐ Back button on login works
☐ All buttons navigate correctly

Links:
☐ Feature link scrolls smoothly
☐ Benefits link scrolls smoothly
☐ Footer links clickable (they go to #)
```

### Role-Specific UI Tests

```
Login Page:
☐ Visit /login?role=student
  ☐ Badge shows "Student Login" (blue)
  ☐ Back button visible

☐ Visit /login?role=school
  ☐ Badge shows "School Admin Login" (indigo)
  ☐ Back button visible

☐ Demo credentials visible on both
```

---

## Automated Testing Script

### Browser Console Tests

```javascript
// Test 1: Check landing page loads
console.assert(document.querySelector("header") !== null, "Header not found");

// Test 2: Check hero section exists
console.assert(
  document.querySelector("section") !== null,
  "Hero section not found",
);

// Test 3: Count feature cards
const featureCards = document.querySelectorAll('[class*="feature"]');
console.assert(featureCards.length >= 6, "Feature cards not found");

// Test 4: Check footer exists
console.assert(document.querySelector("footer") !== null, "Footer not found");

// Test 5: Check buttons exist
const buttons = document.querySelectorAll("button");
console.assert(buttons.length > 0, "No buttons found");

console.log("All basic checks passed ✅");
```

### React Component Tests

```typescript
// In your test file (jest/vitest)
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LandingPage from '../LandingPage';

describe('LandingPage', () => {
  it('renders headline', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText(/Unlock Student Success/i)).toBeInTheDocument();
  });

  it('renders student login button', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText(/Login as Student/i)).toBeInTheDocument();
  });

  it('renders school admin button', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText(/Login as School Admin/i)).toBeInTheDocument();
  });

  it('renders feature cards', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText(/Performance Analytics/i)).toBeInTheDocument();
    expect(screen.getByText(/Goal Tracking/i)).toBeInTheDocument();
  });

  it('renders stats', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText(/500\+/)).toBeInTheDocument();
    expect(screen.getByText(/92%/)).toBeInTheDocument();
  });
});
```

---

## Performance Testing

### Lighthouse Audit

1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Click "Analyze page load"
4. Check scores for:
   - Performance: > 90
   - Accessibility: > 90
   - Best Practices: > 90
   - SEO: > 90

### Load Time Check

```bash
# Using curl
curl -o /dev/null -s -w "%{time_total}s\n" http://localhost:5173/

# Expected: < 2 seconds
```

### Bundle Size Check

```bash
# Check build output size
cd client
npm run build

# Look for: "dist/index.js"
# Should be reasonable size (component should add ~20KB uncompressed)
```

---

## Network/API Tests

### Check No Unnecessary Calls

1. Open DevTools → Network tab
2. Reload page
3. Verify:
   - [ ] No API calls on page load
   - [ ] Only static assets loaded
   - [ ] No 404 errors
   - [ ] No failed requests

---

## Accessibility Testing

### Keyboard Navigation

```
1. Press Tab repeatedly
☐ Can tab through all interactive elements
☐ Focus is visible at each step
☐ Tab order is logical
☐ Can activate buttons with Enter/Space
```

### Screen Reader Testing

```
1. Use screen reader (NVDA, JAWS, or Mac VoiceOver)
☐ All text is readable
☐ Images have descriptions
☐ Buttons are labeled
☐ Headings are announced
☐ Links are labeled with text
```

### Color Contrast Check

```
Use tool: https://webaim.org/resources/contrastchecker/
☐ All text has sufficient contrast
☐ Colored elements are distinguishable
☐ WCAG AA or AAA compliant
```

---

## Browser Compatibility Testing

Test in these browsers:

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

Verify:

- [ ] Layout looks correct
- [ ] All styles apply
- [ ] Animations smooth
- [ ] No console errors
- [ ] Fonts render correctly

---

## Demo Credentials Test

```
Test with demo credentials on login page:

School Admin:
Email:    admin@school.com
Password: password123

Student:
Email:    student1@example.com
Password: password123
```

1. [ ] Start at landing page
2. [ ] Click "School Admin"
3. [ ] Should be on /login?role=school
4. [ ] Badge shows "School Admin Login"
5. [ ] Enter credentials
6. [ ] Should login successfully
7. [ ] Return to landing page
8. [ ] Repeat for student role

---

## Common Issues & Solutions

### Issue: Page doesn't load

**Solution:** Check that route is added in App.tsx

### Issue: Navigation not working

**Solution:** Verify useNavigate import and usage

### Issue: Styles look wrong

**Solution:** Check Tailwind CSS is configured properly

### Issue: Icons not showing

**Solution:** Verify lucide-react is installed

### Issue: Mobile layout broken

**Solution:** Check responsive breakpoints in code

### Issue: Role parameter not working

**Solution:** Verify useSearchParams in LoginPage

---

## Sign-Off Checklist

After running all tests, verify:

- [ ] Landing page loads
- [ ] All sections visible
- [ ] Navigation works
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Hover effects work
- [ ] No console errors
- [ ] No accessibility issues
- [ ] Demo credentials work
- [ ] Performance acceptable
- [ ] Browser compatibility OK

**Ready for deployment: **\_\_\_\_** (Date)**

---

## Quick Troubleshooting

### If landing page not showing

```bash
# Check routes in App.tsx
# Should have:
# <Route path="/" element={<LandingPage />} />
# <Route path="/login" element={<LoginPage />} />
# <Route path="*" element={<Navigate to="/" />} />
```

### If buttons not working

```bash
# Check useNavigate is imported
# Check onClick handlers use navigate()
# Check route paths are correct
```

### If styles look weird

```bash
# Check Tailwind CSS is loaded
# Clear browser cache
# Restart dev server
# npm run dev
```

### If build fails

```bash
# Check TypeScript errors
# npx tsc --noEmit
# Check imports are correct
# Verify all files exist
```

---

**Testing Complete Checklist:**

- [ ] All manual tests passed
- [ ] Performance acceptable
- [ ] Accessibility verified
- [ ] Browser compatibility confirmed
- [ ] No errors in console
- [ ] Demo credentials work
- [ ] Navigation flows correct
- [ ] Responsive design working
- [ ] Ready for production
