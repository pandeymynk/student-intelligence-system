// src/App.tsx

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PrivateRoute } from "./components/PrivateRoute";
import { LandingPage } from "./components";
import {
  LoginPage,
  SignupPage,
  SchoolDashboard,
  StudentDashboard,
  ParentDashboard,
  CounselorDashboard,
} from "./pages";

function App() {
  return (
    <Router
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/unauthorized"
            element={
              <div className="flex items-center justify-center min-h-screen">
                Unauthorized Access
              </div>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard/school/*"
            element={
              <PrivateRoute requiredRoles={["ADMIN", "SCHOOL", "SCHOOL_ADMIN"]}>
                <SchoolDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/student/*"
            element={
              <PrivateRoute requiredRoles={["STUDENT"]}>
                <StudentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/parent/*"
            element={
              <PrivateRoute requiredRoles={["PARENT"]}>
                <ParentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/counselor/*"
            element={
              <PrivateRoute requiredRoles={["COUNSELOR"]}>
                <CounselorDashboard />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
