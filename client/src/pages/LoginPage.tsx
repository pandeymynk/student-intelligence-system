import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Mail, Lock, Loader, ArrowLeft, Brain, GraduationCap, Heart, Users, Building2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

type RoleKey = "STUDENT" | "PARENT" | "COUNSELOR" | "SCHOOL";

const ROLES: { key: RoleKey; label: string; icon: React.ReactNode; color: string; route: string; demo: string }[] = [
  { key: "STUDENT", label: "Student", icon: <GraduationCap size={16} />, color: "#3b82f6", route: "/dashboard/student", demo: "student1@example.com" },
  { key: "PARENT", label: "Parent", icon: <Heart size={16} />, color: "#10b981", route: "/dashboard/parent", demo: "parent1@example.com" },
  { key: "COUNSELOR", label: "Counselor", icon: <Users size={16} />, color: "#8b5cf6", route: "/dashboard/counselor", demo: "counselor1@example.com" },
  { key: "SCHOOL", label: "School Admin", icon: <Building2 size={16} />, color: "#f59e0b", route: "/dashboard/school", demo: "admin@school.com" },
];

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const roleParam = searchParams.get("role") || "student";
  const initialKey: RoleKey =
    roleParam === "school" ? "SCHOOL"
    : roleParam === "parent" ? "PARENT"
    : roleParam === "counselor" ? "COUNSELOR"
    : "STUDENT";

  const [activeRole, setActiveRole] = useState<RoleKey>(initialKey);
  const currentRole = ROLES.find((r) => r.key === activeRole)!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(email, password);
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const user = JSON.parse(storedUser);
        const map: Record<string, string> = {
          ADMIN: "/dashboard/school", SCHOOL: "/dashboard/school",
          STUDENT: "/dashboard/student", PARENT: "/dashboard/parent",
          COUNSELOR: "/dashboard/counselor",
        };
        navigate(map[user.role] || currentRole.route);
      } else {
        navigate(currentRole.route);
      }
    } catch (err: any) {
      setError(err.message || "Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail(currentRole.demo);
    setPassword("password123");
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── Left panel (brand story) ──────────────────────────────────────── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[44%] p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg,#0a0f1e 0%,#0d1a38 70%,#0a0f1e 100%)" }}
      >
        {/* Dot-grid texture */}
        <div className="absolute inset-0 pointer-events-none opacity-20"
          style={{ backgroundImage: "radial-gradient(circle,rgba(59,130,246,0.35) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
            <Brain size={20} className="text-white" />
          </div>
          <div>
            <div className="font-display text-white text-xl font-bold">SIS</div>
            <div className="text-slate-500 text-xs">Student Intelligence System</div>
          </div>
        </div>

        {/* Main quote */}
        <div className="relative">
          <div className="text-6xl font-display font-black leading-none mb-8" style={{ color: "rgba(255,255,255,0.04)" }}>"</div>
          <blockquote>
            <p className="font-display text-3xl font-bold text-white leading-snug mb-6">
              We don't judge students<br />
              in one exam.<br />
              <span style={{ color: "#f59e0b" }}>We understand them<br />over time.</span>
            </p>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Track performance, identify strengths, deliver guidance — and help every student find their right path.
            </p>
          </blockquote>
        </div>

        {/* Bottom stats */}
        <div className="relative flex gap-10">
          {[{ v: "500+", l: "Schools" }, { v: "50K+", l: "Students" }, { v: "92%", l: "Accuracy" }].map(({ v, l }) => (
            <div key={l}>
              <div className="font-display text-xl font-bold text-white">{v}</div>
              <div className="text-slate-500 text-xs mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel (form) ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 py-12 bg-white">
        <div className="w-full max-w-md mx-auto">

          {/* Back button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>

          {/* Header */}
          <h1 className="font-display text-3xl font-bold text-slate-900 mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm mb-8">Sign in to access your dashboard</p>

          {/* Role selector */}
          <div className="grid grid-cols-4 gap-2 p-1 rounded-2xl mb-8" style={{ background: "#f1f5f9" }}>
            {ROLES.map((r) => (
              <button
                key={r.key}
                onClick={() => setActiveRole(r.key)}
                className="flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl text-xs font-semibold transition-all"
                style={
                  activeRole === r.key
                    ? { background: "white", color: r.color, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }
                    : { color: "#94a3b8" }
                }
              >
                <span style={{ color: activeRole === r.key ? r.color : "#94a3b8" }}>{r.icon}</span>
                {r.label}
              </button>
            ))}
          </div>

          {/* Active role badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: `${currentRole.color}12`, color: currentRole.color, border: `1px solid ${currentRole.color}30` }}
          >
            {currentRole.icon}
            Signing in as {currentRole.label}
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm" style={{ background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all"
                  style={{ border: "1px solid #e2e8f0", background: "#f8fafc" }}
                  onFocus={(e) => { e.target.style.borderColor = currentRole.color; e.target.style.boxShadow = `0 0 0 3px ${currentRole.color}18`; }}
                  onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.boxShadow = "none"; }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-600">Password</label>
                <button type="button" className="text-xs transition-colors" style={{ color: currentRole.color }}>Forgot password?</button>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-3 rounded-xl border text-sm outline-none transition-all"
                  style={{ border: "1px solid #e2e8f0", background: "#f8fafc" }}
                  onFocus={(e) => { e.target.style.borderColor = currentRole.color; e.target.style.boxShadow = `0 0 0 3px ${currentRole.color}18`; }}
                  onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.boxShadow = "none"; }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all mt-2 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0"
              style={{ background: `linear-gradient(135deg, ${currentRole.color}, ${currentRole.color}cc)`, color: "white", boxShadow: `0 4px 16px ${currentRole.color}40` }}
            >
              {isLoading ? <Loader size={16} className="animate-spin" /> : null}
              {isLoading ? "Signing in…" : `Sign In as ${currentRole.label}`}
              {!isLoading && <ArrowRight size={16} />}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Demo Credentials</span>
              <button onClick={fillDemo} className="text-xs font-semibold px-3 py-1 rounded-lg transition-colors" style={{ color: currentRole.color, background: `${currentRole.color}12` }}>
                Auto-fill
              </button>
            </div>
            <div className="text-xs text-slate-500 space-y-0.5">
              <div><span className="font-medium text-slate-700">Email:</span> {currentRole.demo}</div>
              <div><span className="font-medium text-slate-700">Password:</span> password123</div>
            </div>
          </div>

          {/* Sign up link */}
          <p className="text-center text-xs text-slate-400 mt-6">
            Don't have an account?{" "}
            <button onClick={() => navigate("/signup")} className="font-semibold transition-colors" style={{ color: currentRole.color }}>
              Sign up free
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
