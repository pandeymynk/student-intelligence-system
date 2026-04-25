import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  Target,
  TrendingUp,
  Compass,
  BarChart3,
  Users,
  GraduationCap,
  Heart,
  Building2,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  Star,
} from "lucide-react";

// ── Animated counter hook ──────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ── Intersection observer hook ─────────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ── SVG circular progress ──────────────────────────────────────────────────────
const CircleProgress: React.FC<{ pct: number; size?: number; stroke?: string }> = ({
  pct, size = 56, stroke = "#f59e0b",
}) => {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={stroke} strokeWidth="4" strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1.2s ease" }}
      />
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { ref: statsRef, inView: statsVisible } = useInView(0.3);
  const { ref: heroRef, inView: heroVisible } = useInView(0.1);

  const schools = useCountUp(500, 1600, statsVisible);
  const students = useCountUp(50000, 1800, statsVisible);
  const confidence = useCountUp(92, 1400, statsVisible);

  const STEPS = [
    { n: "01", title: "School Adds Data", body: "Marks, attendance, and behavior notes are uploaded by the school admin — the foundation of understanding.", icon: <Building2 size={20} /> },
    { n: "02", title: "We Track Over Years", body: "Performance patterns build across 2–3 years. One exam is noise. Years of data is signal.", icon: <TrendingUp size={20} /> },
    { n: "03", title: "AI Understands the Student", body: "Strengths, learning style, consistency, and growth trajectory — mapped with precision.", icon: <Brain size={20} /> },
    { n: "04", title: "Continuous Guidance Delivered", body: "Weekly, actionable advice for students. Instant alerts for parents. Counselor-ready reports.", icon: <Compass size={20} /> },
    { n: "05", title: "Career Clarity Achieved", body: "Data-backed career direction that gives students confidence and parents peace of mind.", icon: <Target size={20} /> },
  ];

  const PORTALS = [
    {
      role: "Student", icon: <GraduationCap size={28} />, color: "#3b82f6", bg: "rgba(59,130,246,0.08)",
      tagline: "Track your journey, not just your score.",
      features: ["View marks across 2+ years", "Get weekly AI guidance", "Explore career pathways", "Build skill profile"],
      path: "/login?role=student",
    },
    {
      role: "Parent", icon: <Heart size={28} />, color: "#10b981", bg: "rgba(16,185,129,0.08)",
      tagline: "Understand your child beyond marks.",
      features: ["Monthly progress reports", "Strength & weakness insights", "Real-time alerts", "Book counselor sessions"],
      path: "/login?role=parent",
    },
    {
      role: "Counselor", icon: <Users size={28} />, color: "#8b5cf6", bg: "rgba(139,92,246,0.08)",
      tagline: "Guide with data, not guesswork.",
      features: ["Full student case history", "At-risk early warnings", "Session management", "Career recommendation tools"],
      path: "/login?role=counselor",
    },
    {
      role: "School Admin", icon: <Building2 size={28} />, color: "#f59e0b", bg: "rgba(245,158,11,0.08)",
      tagline: "Manage your school's student intelligence.",
      features: ["Bulk marks upload", "School-wide analytics", "At-risk dashboards", "Weekly automated reports"],
      path: "/login?role=school",
    },
  ];

  const TESTIMONIALS = [
    {
      quote: "For the first time, I understood why my son struggles with Hindi. It's not laziness — he's a visual learner. SIS showed us that in 10 minutes.",
      name: "Sunita Agarwal",
      role: "Parent, Grade 10 student",
      initial: "S",
      color: "#10b981",
    },
    {
      quote: "My counselor showed me my 2-year data and said 'You're built for data science.' I'd never thought of that. Now I'm preparing for JEE with actual clarity.",
      name: "Arjun Mehta",
      role: "Student, Grade 12",
      initial: "A",
      color: "#3b82f6",
    },
    {
      quote: "We identified 28 at-risk students before they dropped — not after. Our board results improved 11% in one year. This is what data-driven education looks like.",
      name: "Dr. Priya Sharma",
      role: "Principal, DPS Rohini",
      initial: "P",
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="font-sans overflow-x-hidden">
      {/* ── Navigation ─────────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 w-full z-50 transition-all"
        style={{ background: "rgba(10,15,30,0.96)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
              <Brain size={18} className="text-white" />
            </div>
            <span className="font-display text-white text-xl font-bold">SIS</span>
            <span className="text-slate-500 text-sm hidden sm:inline ml-1">Student Intelligence</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {[["How It Works", "#how-it-works"], ["Portals", "#portals"], ["Testimonials", "#testimonials"]].map(([label, href]) => (
              <a key={label} href={href} className="text-slate-400 hover:text-white text-sm transition-colors duration-200">{label}</a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => navigate("/login")} className="text-slate-400 hover:text-white text-sm px-4 py-2 transition-colors">Sign In</button>
            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2 rounded-xl text-sm font-bold transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0a0f1e", boxShadow: "0 4px 16px rgba(245,158,11,0.3)" }}
            >
              Get Started Free
            </button>
          </div>

          <button className="md:hidden text-slate-300" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden px-6 pb-4 space-y-2" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            {PORTALS.map((p) => (
              <button key={p.role} onClick={() => { navigate(p.path); setMobileOpen(false); }} className="w-full text-left text-slate-300 py-2 text-sm">
                {p.role} Login
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="min-h-screen flex items-center pt-20"
        style={{ background: "linear-gradient(160deg,#0a0f1e 0%,#0d1a38 60%,#0a0f1e 100%)" }}
      >
        {/* Subtle dot-grid background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
          backgroundImage: "radial-gradient(circle, rgba(59,130,246,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center w-full relative">
          {/* Left: Headline */}
          <div className={`transition-all duration-700 ${heroVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-8"
              style={{ background: "rgba(59,130,246,0.12)", color: "#60a5fa", border: "1px solid rgba(59,130,246,0.25)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              AI-Powered Career Intelligence Platform
            </div>

            <h1 className="font-display text-[3.2rem] lg:text-[5rem] font-bold text-white leading-[1.05] mb-6 tracking-tight">
              One exam<br />
              <em className="not-italic" style={{ color: "#f59e0b" }}>says nothing.</em><br />
              Two years<br />
              say everything.
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-[480px]">
              We track students across years, understand their unique strengths, and guide them to the right career — not based on one test, but on real longitudinal data.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base transition-all hover:-translate-y-0.5 active:translate-y-0"
                style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0a0f1e", boxShadow: "0 8px 24px rgba(245,158,11,0.35)" }}
              >
                Start Your Journey <ArrowRight size={18} />
              </button>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-white transition-all hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)" }}
              >
                See How It Works <ChevronDown size={18} />
              </a>
            </div>

            <div className="flex items-center gap-10">
              {[{ v: "500+", l: "Schools" }, { v: "50K+", l: "Students" }, { v: "92%", l: "Clarity Rate" }].map(({ v, l }) => (
                <div key={l}>
                  <div className="font-display text-2xl font-bold text-white">{v}</div>
                  <div className="text-slate-500 text-xs mt-0.5 tracking-wide">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Animated student card */}
          <div className={`hidden lg:flex justify-end transition-all duration-700 delay-200 ${heroVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="relative">
              {/* Main card */}
              <div
                className="w-[340px] rounded-2xl overflow-hidden"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(24px)", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}
              >
                {/* Card header */}
                <div className="p-6 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center font-display text-lg font-bold text-white" style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}>R</div>
                    <div className="flex-1">
                      <div className="text-white font-semibold text-sm">Rahul Sharma</div>
                      <div className="text-slate-400 text-xs">Grade 10-A · Science · Roll 101</div>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(34,197,94,0.12)", color: "#4ade80" }}>
                      <TrendingUp size={10} /> Growing
                    </div>
                  </div>
                </div>

                {/* Subject bars */}
                <div className="p-6 space-y-3.5">
                  <div className="text-slate-400 text-xs font-semibold tracking-wider uppercase mb-4">18-Month Performance</div>
                  {[
                    { s: "Mathematics", pct: 88, c: "#3b82f6" },
                    { s: "Science", pct: 76, c: "#8b5cf6" },
                    { s: "English", pct: 82, c: "#10b981" },
                    { s: "Hindi", pct: 61, c: "#f59e0b" },
                    { s: "Social Studies", pct: 73, c: "#ec4899" },
                  ].map(({ s, pct, c }, i) => (
                    <div key={s}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-slate-300 text-xs">{s}</span>
                        <span className="text-xs font-semibold" style={{ color: c }}>{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${pct}%`,
                            background: c,
                            animation: `growBar 1.4s cubic-bezier(0.4,0,0.2,1) ${i * 0.18}s both`,
                            opacity: 0.9,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Career match footer */}
                <div className="mx-6 mb-6 p-4 rounded-xl" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.18)" }}>
                  <div className="text-xs text-blue-300 font-semibold tracking-wider uppercase mb-2">Top Career Match</div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-semibold text-sm">Engineering & Technology</div>
                      <div className="text-slate-400 text-xs mt-0.5">Computer Science · Data Science</div>
                    </div>
                    <div className="font-display text-2xl font-bold" style={{ color: "#f59e0b" }}>88%</div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div
                className="absolute -top-5 -right-6 px-3 py-2 rounded-xl text-xs font-bold shadow-xl"
                style={{ background: "linear-gradient(135deg,#10b981,#059669)", color: "white", animation: "fadeUp 0.6s ease 0.8s both", boxShadow: "0 8px 24px rgba(16,185,129,0.4)" }}
              >
                Growth Score: 74 ↑
              </div>
              <div
                className="absolute -bottom-5 -left-6 px-3 py-2 rounded-xl text-xs font-bold shadow-xl"
                style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0a0f1e", animation: "fadeUp 0.6s ease 1.1s both", boxShadow: "0 8px 24px rgba(245,158,11,0.4)" }}
              >
                3 Actions This Week
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-xs tracking-[0.15em] uppercase">The Problem</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mt-4 leading-tight">
              Most students choose the<br />wrong path — and regret it.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { stat: "67%", desc: "of students regret their stream choice by the end of Year 2", accent: "#ef4444" },
              { stat: "4 yrs", desc: "average time wasted before realising a career isn't the right fit", accent: "#f59e0b" },
              { stat: "1 in 3", desc: "parents decide based only on marks, missing their child's real potential", accent: "#8b5cf6" },
            ].map(({ stat, desc, accent }) => (
              <div key={stat} className="text-center p-8 rounded-2xl transition-all hover:-translate-y-1" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                <div className="font-display text-5xl font-black mb-3" style={{ color: accent }}>{stat}</div>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solution pillars ───────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "#f1f5f9" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-xs tracking-[0.15em] uppercase">Our Approach</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mt-4 leading-tight">
              Understanding students,<br />not just their scores.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <BarChart3 size={22} />, title: "Longitudinal Tracking", desc: "2–3 years of marks, behavior, and skill data — not a single snapshot.", color: "#3b82f6" },
              { icon: <Brain size={22} />, title: "Deep Pattern Analysis", desc: "AI identifies learning style, consistency, and true academic strengths.", color: "#8b5cf6" },
              { icon: <Compass size={22} />, title: "Continuous Guidance", desc: "Weekly, actionable advice tailored to where the student is right now.", color: "#10b981" },
              { icon: <Target size={22} />, title: "Career Clarity", desc: "Data-backed direction that gives students and parents genuine confidence.", color: "#f59e0b" },
            ].map(({ icon, title, desc, color }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 transition-all hover:-translate-y-1"
                style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: `${color}18`, color }}>
                  {icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-xs tracking-[0.15em] uppercase">The System</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mt-4">How It Works</h2>
            <p className="text-slate-500 mt-4 text-base max-w-xl mx-auto">Five clear steps from data to career clarity — designed for schools, students, and parents.</p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-blue-200 via-blue-400 to-purple-300 hidden md:block" />

            <div className="space-y-10">
              {STEPS.map(({ n, title, body, icon }, i) => (
                <div key={n} className="flex gap-8 items-start group">
                  <div
                    className="relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center font-display text-base font-bold text-white transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, hsl(${220 + i * 20},80%,55%), hsl(${240 + i * 20},80%,60%))`, boxShadow: `0 4px 16px hsla(${220 + i * 20},80%,55%,0.4)` }}
                  >
                    {icon}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="text-xs text-slate-400 font-semibold tracking-wider uppercase mb-1">Step {n}</div>
                    <h3 className="font-semibold text-slate-900 text-lg mb-2">{title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Role Portals ───────────────────────────────────────────────────── */}
      <section id="portals" className="py-24" style={{ background: "#0a0f1e" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-semibold text-xs tracking-[0.15em] uppercase" style={{ color: "#f59e0b" }}>Access Your Portal</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mt-4">Built for every stakeholder</h2>
            <p className="text-slate-400 mt-4 text-base max-w-xl mx-auto">One platform, four perspectives — every role gets exactly what they need.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTALS.map(({ role, icon, color, bg, tagline, features, path }) => (
              <div
                key={role}
                className="rounded-2xl p-6 flex flex-col transition-all hover:-translate-y-1.5 cursor-pointer group"
                style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}30`, backdropFilter: "blur(12px)" }}
                onClick={() => navigate(path)}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ background: bg, color }}>
                  {icon}
                </div>
                <h3 className="font-semibold text-white text-lg mb-1">{role}</h3>
                <p className="text-sm mb-5" style={{ color: `${color}bb` }}>{tagline}</p>
                <ul className="space-y-2 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 size={13} style={{ color, flexShrink: 0, marginTop: 2 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all group-hover:gap-3"
                  style={{ background: bg, color, border: `1px solid ${color}40` }}
                >
                  Enter Portal <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats banner ───────────────────────────────────────────────────── */}
      <section ref={statsRef} className="py-16" style={{ background: "linear-gradient(135deg,#1e3a5f,#1e1b4b)" }}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: `${schools}+`, label: "Schools Using SIS" },
            { value: `${(students / 1000).toFixed(0)}K+`, label: "Students Tracked" },
            { value: `${confidence}%`, label: "Career Clarity Rate" },
            { value: "24/7", label: "Guidance Available" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="font-display text-4xl lg:text-5xl font-bold text-white mb-2">{value}</div>
              <div className="text-blue-300 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-24" style={{ background: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-xs tracking-[0.15em] uppercase">What They Say</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mt-4">Real outcomes, real people.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(({ quote, name, role, initial, color }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-8 flex flex-col transition-all hover:-translate-y-1"
                style={{ border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f59e0b" stroke="none" />)}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6 italic">"{quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm" style={{ background: color }}>
                    {initial}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{name}</div>
                    <div className="text-slate-400 text-xs">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "linear-gradient(135deg,#0a0f1e,#0d1a38)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Ready to guide your<br />student's future?
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Join 500+ schools already using data to make better career decisions for their students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/login")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0a0f1e", boxShadow: "0 8px 24px rgba(245,158,11,0.4)" }}
            >
              Get Started Free <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate("/login?role=school")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base text-white transition-all hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)" }}
            >
              School Admin Login
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer style={{ background: "#070c18", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
                <Brain size={16} className="text-white" />
              </div>
              <span className="font-display text-white font-bold">SIS</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-[200px]">
              Student Intelligence System — guiding students to the right career through data-driven insights.
            </p>
          </div>
          {[
            { head: "Product", links: ["Features", "How It Works", "Pricing", "Security"] },
            { head: "Portals", links: ["Student Login", "Parent Login", "Counselor Login", "School Admin"] },
            { head: "Company", links: ["About", "Blog", "Careers", "Contact"] },
          ].map(({ head, links }) => (
            <div key={head}>
              <h4 className="text-white text-sm font-semibold mb-4">{head}</h4>
              <ul className="space-y-2">
                {links.map((l) => <li key={l}><a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-slate-600 text-xs">© 2025 Student Intelligence System. All rights reserved.</p>
          <div className="flex gap-6 mt-2 sm:mt-0">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* Keyframe injection */}
      <style>{`
        @keyframes growBar {
          from { width: 0% !important; }
          to { width: var(--bar-final, 100%); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        [style*="animation: growBar"] { animation-fill-mode: both !important; }
        [style*="animation: fadeUp"] { animation-fill-mode: both !important; }
      `}</style>
    </div>
  );
};

export default LandingPage;
