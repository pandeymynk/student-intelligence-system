// src/pages/SignupPage.tsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Phone, User, Loader } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { Alert, FormInput, FormSelect } from "../components";

const SignupPage: React.FC = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (!formData.role) {
      setError("Please select a role");
      return;
    }

    setIsLoading(true);

    try {
      await signup(
        formData.email,
        formData.password,
        formData.phone,
        formData.role,
      );
      navigate(`/dashboard/${formData.role.toLowerCase()}`);
    } catch (err: any) {
      setError(err.message || "Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary-600 mb-2">SIS</h1>
            <p className="text-gray-600">Create your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert
                type="error"
                message={error}
                onClose={() => setError("")}
              />
            )}

            <FormInput
              label="Email"
              type="email"
              name="email"
              placeholder="your@email.com"
              icon={<Mail size={18} />}
              value={formData.email}
              onChange={handleInputChange}
              disabled={isLoading}
              required
            />

            <FormInput
              label="Phone"
              type="tel"
              name="phone"
              placeholder="+91 XXXXX XXXXX"
              icon={<Phone size={18} />}
              value={formData.phone}
              onChange={handleInputChange}
              disabled={isLoading}
              required
            />

            <FormSelect
              label="Role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              disabled={isLoading}
              options={[
                { value: "STUDENT", label: "Student" },
                { value: "PARENT", label: "Parent" },
                { value: "SCHOOL", label: "School Admin" },
                { value: "COUNSELOR", label: "Counselor" },
              ]}
              placeholder="Select your role"
              required
            />

            <FormInput
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              icon={<Lock size={18} />}
              value={formData.password}
              onChange={handleInputChange}
              disabled={isLoading}
              helperText="At least 8 characters"
              required
            />

            <FormInput
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              icon={<Lock size={18} />}
              value={formData.confirmPassword}
              onChange={handleInputChange}
              disabled={isLoading}
              required
            />

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {isLoading && <Loader size={18} className="animate-spin" />}
              {isLoading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-primary-600 font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
