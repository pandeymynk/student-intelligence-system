# Student Intelligence System - React Frontend

## Quick Start

### Install Dependencies

```bash
npm install
```

### Setup Environment

```bash
cp .env.example .env.local
# Edit .env.local with your API URL and other settings
```

### Development

```bash
npm run dev
```

The app will run on `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── api/              # API client and integration
│   └── client.ts    # Axios wrapper with auth interceptors
├── components/       # Reusable React components
│   ├── Layout.tsx   # Main layout with sidebar + header
│   ├── PrivateRoute.tsx  # Route protection
│   ├── Alert.tsx    # Alert/notification component
│   ├── Card.tsx     # Card container component
│   ├── Modal.tsx    # Modal/dialog component
│   ├── Badge.tsx    # Badge/label component
│   ├── FormInput.tsx # Input field component
│   ├── FormSelect.tsx # Select dropdown component
│   └── ...other shared components
├── context/         # React context and providers
│   └── AuthContext.tsx # Authentication state management
├── hooks/           # Custom React hooks
│   └── useAuth.ts   # Hook to use auth context
├── pages/           # Page components (different dashboards)
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── SchoolDashboard.tsx (to be created)
│   ├── StudentDashboard.tsx (to be created)
│   ├── ParentDashboard.tsx (to be created)
│   └── CounselorDashboard.tsx (to be created)
├── types/           # TypeScript interfaces
│   └── index.ts     # Shared types
├── App.tsx          # Main app component and router
├── main.tsx         # Entry point
└── index.css        # Tailwind CSS and global styles
```

## Key Features

### Authentication

- Login/signup with email and password
- JWT token management (stored in localStorage)
- Automatic token injection in API requests
- 401 error handling with redirect to login

### Components

- **Layout**: Responsive sidebar + header with user menu
- **PrivateRoute**: Route protection based on user roles
- **Alert**: Toast-like notifications (success, error, warning, info)
- **Card**: Container component for content grouping
- **Modal**: Modal dialogs for forms or confirmations
- **Badge**: Status badges and tags
- **Form Components**: Reusable input and select fields

### Design System

- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Primary Colors**: Primary (600, 700), Success, Warning, Danger
- **Responsive**: Mobile-first approached with breakpoints at sm, md, lg, xl

## API Integration

The `apiClient` is pre-configured with:

- Base URL from `VITE_API_URL` environment variable
- Automatic JWT token injection
- Error handling with 401 logout
- Request/response typing using TypeScript

Example usage:

```tsx
import { apiClient } from "@/api/client";

// Get student data
const student = await apiClient.getStudent(studentId);

// Record marks
await apiClient.recordMarks(
  studentId,
  schoolId,
  subject,
  marks,
  totalMarks,
  examType,
  examDate,
);

// Get guidance
const guidance = await apiClient.getLatestGuidance(studentId);
```

## Styling

Global styles use Tailwind CSS utility classes with custom components defined in `@layer components`:

- `.btn-primary`, `.btn-secondary`, `.btn-danger` for buttons
- `.card` for card containers
- `.form-group`, `.form-label`, `.form-input` for forms
- `.alert`, `.alert-success`, `.alert-error` for alerts
- `.badge`, `.badge-success`, `.badge-warning` for badges

## Development Tips

1. **State Management**: Use React Context for global state (auth). Component state with `useState` for local state.
2. **API Calls**: Always catch errors and show user-friendly messages using `Alert` component.
3. **Loading States**: Use `LoadingSpinner` component during async operations.
4. **Type Safety**: Ensure all API responses and state are fully typed using `src/types/index.ts`.
5. **Responsive Design**: Test on mobile, tablet, and desktop. Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:).

## Next Steps

1. Create School Dashboard (StudentManagement, MarksUpload, AtRiskStudents, ClassPerformance)
2. Create Student Dashboard (PerformanceOverview, GuidanceHub, SkillTests, ProgressTracking)
3. Create Parent Dashboard (StudentReports, CounselorBooking, Alerts)
4. Integrate charts (Recharts) for data visualization
5. Add Stripe payment integration
6. Setup deployment (S3 + CloudFront)

## Troubleshooting

**"API Not Connected"**: Ensure backend is running on the URL specified in `.env.local`
**"CORS Error"**: Backend needs CORS headers configured for your frontend URL
**"Token Expired"**: Implement refresh token logic in auth interceptor
**"Styles Not Loading"**: Make sure `npm install` completed and Tailwind CSS is properly configured
