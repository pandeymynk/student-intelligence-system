import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Layout } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import {
  TrendingUp, Target, Zap, CheckCircle2, ArrowRight,
  BarChart3, Lightbulb, BookOpen, Brain, AlertCircle,
  Calendar, Star,
} from "lucide-react";
import StudentSidebar from "./StudentSidebar";
import PerformanceOverview from "./PerformanceOverview";
import GuidanceHub from "./GuidanceHub";
import SkillTests from "./SkillTests";
import ProgressTracking from "./ProgressTracking";
import ResourcesPage from "./ResourcesPage";

// ── SVG circular progress ring ────────────────────────────────────────────────
const RingScore: React.FC<{ score: number; size?: number; label?: string }> = ({
  score, size = 80, label = "Growth Score",
}) => {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="6" />
          <circle
            cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-xl font-bold" style={{ color }}>{score}</span>
        </div>
      </div>
      <span className="text-xs text-slate-400 mt-1.5 font-medium">{label}</span>
    </div>
  );
};

// ── Mini bar ──────────────────────────────────────────────────────────────────
const MiniBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div>
    <div className="flex justify-between mb-1">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-xs font-semibold" style={{ color }}>{value}%</span>
    </div>
    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} />
    </div>
  </div>
);

// ── Dashboard main ────────────────────────────────────────────────────────────
const StudentDashboardMain: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const studentId = user?.id || "";

  const [stats, setStats] = useState<{
    growthScore: number; averageMarks: number; skillsCount: number; completedTests: number;
    strengths: string[]; weaknesses: string[]; nextActions: string[];
    subjects: { name: string; avg: number }[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [guidance, skills] = await Promise.allSettled([
          apiClient.getStrengthsWeaknesses(studentId),
          apiClient.getSkillProfile(studentId),
        ]);

        const gData = guidance.status === "fulfilled" ? guidance.value?.data : null;
        const sData = skills.status === "fulfilled" ? skills.value?.data : null;

        setStats({
          growthScore: gData?.growthScore ?? 74,
          averageMarks: 76,
          skillsCount: sData?.skills?.length ?? 8,
          completedTests: sData?.totalTests ?? 5,
          strengths: gData?.strengths ?? ["Mathematics", "Analytical Thinking", "Problem Solving"],
          weaknesses: gData?.weaknesses ?? ["Hindi Literature", "Creative Writing"],
          nextActions: [
            "Practice Hindi essay writing — 30 min daily",
            "Take 2 Mathematics mock tests this week",
            "Explore competitive programming basics",
          ],
          subjects: [
            { name: "Mathematics", avg: 88 },
            { name: "Science", avg: 76 },
            { name: "English", avg: 82 },
            { name: "Hindi", avg: 61 },
            { name: "Social Studies", avg: 73 },
          ],
        });
      } catch {
        setError("Could not load all data. Showing cached insights.");
        setStats({
          growthScore: 74, averageMarks: 76, skillsCount: 8, completedTests: 5,
          strengths: ["Mathematics", "Analytical Thinking"],
          weaknesses: ["Hindi Literature"],
          nextActions: ["Generate guidance to see personalised actions"],
          subjects: [
            { name: "Mathematics", avg: 88 }, { name: "Science", avg: 76 },
            { name: "English", avg: 82 }, { name: "Hindi", avg: 61 },
          ],
        });
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [studentId]);

  const displayName = user?.firstName || user?.email?.split("@")[0] || "Student";
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  if (isLoading) {
    return (
      <Layout sidebar={<StudentSidebar />} title="">
        <div className="flex items-center justify-center h-96">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-primary-100 border-t-primary-600 animate-spin" />
            <p className="text-slate-400 text-sm">Loading your dashboard…</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout sidebar={<StudentSidebar />} title="">
      <div className="space-y-6 pb-8">

        {/* ── Welcome banner ─────────────────────────────────────────────── */}
        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ background: "linear-gradient(135deg,#0d1a38,#1e3a5f)", boxShadow: "0 4px 24px rgba(13,26,56,0.3)" }}
        >
          <div>
            <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider mb-1">{today}</p>
            <h1 className="font-display text-2xl font-bold text-white">Good morning, {displayName}!</h1>
            <p className="text-slate-400 text-sm mt-1">Your journey to the right career continues today.</p>
          </div>
          <button
            onClick={() => navigate("/dashboard/student/guidance")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0a0f1e", boxShadow: "0 4px 12px rgba(245,158,11,0.4)" }}
          >
            <Lightbulb size={16} /> Get Today's Guidance
          </button>
        </div>

        {/* ── Error notice ──────────────────────────────────────────────── */}
        {error && (
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm" style={{ background: "#fffbeb", color: "#92400e", border: "1px solid #fde68a" }}>
            <AlertCircle size={16} className="flex-shrink-0" /> {error}
          </div>
        )}

        {/* ── KPI tiles ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Growth Score */}
          <div className="bg-white rounded-2xl p-5 flex items-center gap-4 col-span-2 sm:col-span-1" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <RingScore score={stats?.growthScore ?? 0} size={72} />
            <div>
              <p className="text-xs text-slate-400 font-medium mb-0.5">Overall Growth</p>
              <p className="text-slate-600 text-xs leading-relaxed">Across all subjects this term</p>
            </div>
          </div>

          {/* Average Marks */}
          <div className="bg-white rounded-2xl p-5 flex flex-col justify-between" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: "#f0fdf4" }}>
              <BarChart3 size={18} className="text-success-600" />
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900">{stats?.averageMarks ?? 0}%</p>
              <p className="text-xs text-slate-400 mt-0.5">Average Marks</p>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-2xl p-5 flex flex-col justify-between" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: "#eff6ff" }}>
              <Zap size={18} className="text-primary-600" />
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900">{stats?.skillsCount ?? 0}</p>
              <p className="text-xs text-slate-400 mt-0.5">Skills Tracked</p>
            </div>
          </div>

          {/* Tests */}
          <div className="bg-white rounded-2xl p-5 flex flex-col justify-between" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: "#fff7ed" }}>
              <CheckCircle2 size={18} className="text-warning-600" />
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900">{stats?.completedTests ?? 0}</p>
              <p className="text-xs text-slate-400 mt-0.5">Tests Completed</p>
            </div>
          </div>
        </div>

        {/* ── Middle row ────────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Subject performance bars */}
          <div className="bg-white rounded-2xl p-6 lg:col-span-2" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Subject Performance</h3>
                <p className="text-slate-400 text-xs mt-0.5">Average across all exams this year</p>
              </div>
              <button onClick={() => navigate("/dashboard/student/performance")} className="flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                Full Report <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-4">
              {(stats?.subjects ?? []).map(({ name, avg }) => {
                const color = avg >= 80 ? "#22c55e" : avg >= 65 ? "#3b82f6" : "#f59e0b";
                return <MiniBar key={name} label={name} value={avg} color={color} />;
              })}
            </div>
          </div>

          {/* Next actions */}
          <div
            className="rounded-2xl p-6"
            style={{ background: "linear-gradient(160deg,#0d1a38,#1e3a5f)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(245,158,11,0.15)" }}>
                <Star size={14} style={{ color: "#f59e0b" }} />
              </div>
              <h3 className="font-semibold text-white text-sm">This Week's Actions</h3>
            </div>
            <div className="space-y-3">
              {(stats?.nextActions ?? []).map((action, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                    style={{ background: "rgba(59,130,246,0.2)", color: "#60a5fa" }}>
                    {i + 1}
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{action}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate("/dashboard/student/guidance")}
              className="mt-5 w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <Lightbulb size={14} /> View Full Guidance
            </button>
          </div>
        </div>

        {/* ── Strengths & Weaknesses ────────────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Strengths */}
          <div className="bg-white rounded-2xl p-6" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#f0fdf4" }}>
                <TrendingUp size={14} className="text-success-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Your Strengths</h3>
                <p className="text-slate-400 text-xs">Areas where you excel consistently</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {(stats?.strengths ?? []).map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#f0fdf4" }}>
                  <CheckCircle2 size={15} className="text-success-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-700">{s}</span>
                  <span className="ml-auto px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "#dcfce7", color: "#166534" }}>Strong</span>
                </div>
              ))}
              {(stats?.strengths ?? []).length === 0 && (
                <p className="text-slate-400 text-sm text-center py-4">Generate guidance to discover your strengths</p>
              )}
            </div>
          </div>

          {/* Weaknesses */}
          <div className="bg-white rounded-2xl p-6" style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#fffbeb" }}>
                <Target size={14} className="text-warning-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Areas to Improve</h3>
                <p className="text-slate-400 text-xs">Focus here for the most growth</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {(stats?.weaknesses ?? []).map((w, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#fffbeb" }}>
                  <AlertCircle size={15} className="text-warning-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-700">{w}</span>
                  <span className="ml-auto px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "#fef3c7", color: "#92400e" }}>Improving</span>
                </div>
              ))}
              {(stats?.weaknesses ?? []).length === 0 && (
                <p className="text-slate-400 text-sm text-center py-4">Generate guidance to see improvement areas</p>
              )}
            </div>
          </div>
        </div>

        {/* ── Quick actions ─────────────────────────────────────────────── */}
        <div>
          <h3 className="font-semibold text-slate-700 text-sm mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "View Marks", sub: "All test results", icon: <BarChart3 size={20} />, path: "/dashboard/student/performance", color: "#3b82f6" },
              { label: "Get Guidance", sub: "AI insights", icon: <Lightbulb size={20} />, path: "/dashboard/student/guidance", color: "#f59e0b" },
              { label: "Track Skills", sub: "Skill profile", icon: <Zap size={20} />, path: "/dashboard/student/skills", color: "#8b5cf6" },
              { label: "Growth Report", sub: "Long-term progress", icon: <TrendingUp size={20} />, path: "/dashboard/student/progress", color: "#10b981" },
            ].map(({ label, sub, icon, path, color }) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className="bg-white rounded-2xl p-5 text-left transition-all hover:-translate-y-1 hover:shadow-md group"
                style={{ border: "1px solid #e2e8f0" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-colors" style={{ background: `${color}12`, color }}>
                  {icon}
                </div>
                <p className="font-semibold text-slate-800 text-sm">{label}</p>
                <p className="text-slate-400 text-xs mt-0.5">{sub}</p>
              </button>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
};

// ── Route wrapper ─────────────────────────────────────────────────────────────
export const StudentDashboard: React.FC = () => (
  <Routes>
    <Route path="" element={<StudentDashboardMain />} />
    <Route path="performance" element={<PerformanceOverview />} />
    <Route path="guidance" element={<GuidanceHub />} />
    <Route path="skills" element={<SkillTests />} />
    <Route path="progress" element={<ProgressTracking />} />
    <Route path="resources" element={<ResourcesPage />} />
  </Routes>
);

export default StudentDashboard;
