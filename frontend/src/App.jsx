import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom/client";

// =========================================================================
// REFINED DARK BLACK THEME — True black + purple accents
// =========================================================================
const T = {
  bg: "#000000",
  bgCard: "rgba(12,12,18,0.92)",
  bgInput: "rgba(18,18,26,0.85)",
  bgHover: "rgba(28,28,40,0.7)",
  border: "rgba(100,100,140,0.14)",
  border2: "rgba(139,92,246,0.38)",
  purple: "#7c3aed",
  violet: "#a855f7",
  blue: "#3b82f6",
  sky: "#38bdf8",
  text1: "#ffffff",          // Headings - pure white
  text2: "#e5e7eb",          // Body text - brighter
  text3: "#a1a1aa",          // Secondary - less dim
  success: "#10b981",
  danger: "#ef4444",
  warn: "#f59e0b",
  mono: "'Fira Code', 'JetBrains Mono', monospace",
  sans: "'Plus Jakarta Sans', 'Segoe UI', -apple-system, sans-serif",
  display: "'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif",
  grad: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
  gradText: "linear-gradient(90deg, #a855f7, #3b82f6)",
  gradAccent: "linear-gradient(135deg, #7c3aed, #3b82f6)",
};

const LANGUAGES = ["javascript", "python", "typescript", "java", "html", "css", "cpp", "sql", "bash", "json"];
const EXT_MAP = { javascript: "js", typescript: "ts", python: "py", cpp: "cpp", java: "java", html: "html", css: "css", sql: "sql", bash: "sh", json: "json" };
const PERSISTENT_PAGES = ["review", "visualize", "profile", "history", "dashboard"];

// =========================================================================
// API LAYER
// =========================================================================
const API_BASE = "http://localhost:3000";

function getToken() {
  return localStorage.getItem("cp_token");
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error(`Can't reach the server at ${API_BASE}. Is your backend running?`);
  }

  let data = null;
  try { data = await res.json(); } catch { /* no body */ }

  if (!res.ok) {
    const message = (data && (data.message || data.error)) || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

const AuthAPI = {
  signup(name, email, password) {
    return apiFetch("/auth/signup", { method: "POST", body: JSON.stringify({ name, email, password }) });
  },
  login(email, password) {
    return apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  },
};

function buildReviewPrompt(code, lang) {
  return `Review this ${lang} code. Identify bugs, suggest improvements, note best practices, comment on performance, and comment on readability. Format the response in markdown using "##" section headers and "- " bullet points.\n\nLanguage: ${lang}\n\nCode:\n${code}`;
}

// =========================================================================
// GLOBAL STYLES
// =========================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Fira+Code:wght@400;500;600&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { -webkit-text-size-adjust: 100%; }
    body { 
      background: #000000; 
      color: #e5e7eb; 
      font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif; 
      overflow-x: hidden;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    
    h1, h2, h3, .display { font-family: 'Space Grotesk', system-ui, sans-serif; font-weight: 700; color: #ffffff; }
    
    h1, h2, h3, .display { font-family: 'Space Grotesk', system-ui, sans-serif; font-weight: 700; }
    
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: rgba(20,20,30,0.4); }
    ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: #a855f7; }
    
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes orb { 0%,100% { transform: translate(0,0); } 33% { transform: translate(28px,-18px); } 66% { transform: translate(-18px,14px); } }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes glow { 0%,100% { box-shadow: 0 0 18px rgba(124,58,237,0.18); } 50% { box-shadow: 0 0 28px rgba(124,58,237,0.35); } }
    
    input, textarea, select { 
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif; 
      outline: none;
    }
    
    input:focus, textarea:focus, select:focus {
      border-color: #7c3aed !important;
      box-shadow: 0 0 0 3px rgba(124,58,237,0.18) !important;
    }
    
    button { cursor: pointer; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; transition: all 0.2s ease; }
    button:hover:not(:disabled) { transform: translateY(-1px); }
    button:active:not(:disabled) { transform: translateY(0); }
    button:disabled { cursor: not-allowed; opacity: 0.65; }
    
    .mono { font-family: 'Fira Code', monospace; }
    a { color: inherit; text-decoration: none; }
    
    .container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; align-items: center; gap: 48px; }
    .split-panel { display: flex; height: 100%; }
    .nav-links-desktop { display: flex; gap: 4px; }
    .nav-hamburger { display: none; }
    
    @media (max-width: 900px) {
      .hero-grid { grid-template-columns: 1fr; gap: 36px; }
      .grid-2 { grid-template-columns: 1fr; }
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
      .nav-links-desktop { display: none; }
      .nav-hamburger { display: flex; }
      .split-panel { flex-direction: column; }
      .split-panel > div { width: 100% !important; }
      .split-panel .panel-left { height: 42vh; min-height: 220px; }
      .split-panel .panel-right { height: 58vh; }
    }
    
    @media (max-width: 560px) {
      .grid-4 { grid-template-columns: 1fr; }
      .container { padding: 0 16px; }
    }
  `}</style>
);

// =========================================================================
// SHARED COMPONENTS
// =========================================================================
const MeshBg = () => (
  <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
    <div style={{ position: "absolute", width: "620px", height: "620px", borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.11) 0%,transparent 70%)", top: "-220px", left: "-120px", animation: "orb 14s ease-in-out infinite" }} />
    <div style={{ position: "absolute", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.07) 0%,transparent 70%)", bottom: "-160px", right: "-110px", animation: "orb 16s ease-in-out infinite reverse" }} />
    <div style={{ position: "absolute", width: "380px", height: "380px", borderRadius: "50%", background: "radial-gradient(circle,rgba(168,85,247,0.05) 0%,transparent 70%)", top: "42%", left: "38%", animation: "orb 11s ease-in-out infinite 2s" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(100,100,140,0.035) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
  </div>
);

const GradText = ({ children }) => (
  <span style={{ background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontWeight: 700 }}>{children}</span>
);

const Logo = ({ size = 32, radius = 8 }) => (
  <div style={{ width: size, height: size, borderRadius: radius, background: "rgba(124,58,237,0.12)", border: `1.5px solid ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 0 14px rgba(124,58,237,0.22)" }}>
    <svg viewBox="0 0 32 32" width={size * 0.72} height={size * 0.72}>
      <defs>
        <linearGradient id="prismFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <line x1="1" y1="16" x2="11" y2="16" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="14,6 24,16 14,26" fill="url(#prismFace)" stroke="#c4b5fd" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="21" y1="12.5" x2="31" y2="7" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="22" y1="16" x2="31" y2="16" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="21" y1="19.5" x2="31" y2="25" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  </div>
);

const Spinner = ({ size = 14, color = T.sky }) => (
  <span style={{ width: size, height: size, border: `2px solid rgba(100,100,140,0.35)`, borderTop: `2px solid ${color}`, borderRadius: "50%", display: "inline-block", animation: "spin 0.75s linear infinite" }} />
);

const Card = ({ children, style = {}, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: T.bgCard,
      border: `1px solid ${T.border}`,
      borderRadius: 14,
      padding: "1.25rem 1.35rem",
      transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
      ...style,
    }}
  >
    {children}
  </div>
);

// =========================================================================
// NAVBAR
// =========================================================================
const Navbar = ({ page, setPage, user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItem = (p, label) => (
    <button
      key={p}
      onClick={() => { setPage(p); setMobileOpen(false); }}
      style={{
        padding: "7px 14px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 600,
        background: page === p ? "rgba(124,58,237,0.22)" : "transparent",
        color: page === p ? T.violet : T.text2,
        border: `1px solid ${page === p ? T.border2 : "transparent"}`,
        transition: "all 0.2s",
      }}
    >
      {label}
    </button>
  );

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(18px)", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", height: 58 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <Logo size={30} radius={7} />
            <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "0.01em", background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>CodePrism</span>
          </div>
          <div className="nav-links-desktop">
            {navItem("home", "Home")}
            {navItem("review", "Review")}
            {navItem("visualize", "Visualize")}
            {user && navItem("dashboard", "Dashboard")}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {user ? (
            <div style={{ position: "relative" }} ref={dropdownRef}>
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: T.grad,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  border: `2px solid ${T.border2}`,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{user.name?.charAt(0).toUpperCase() || "U"}</span>
              </div>
              {showDropdown && (
                <div style={{
                  position: "absolute", top: 48, right: 0, width: 210,
                  background: T.bgCard, border: `1px solid ${T.border2}`, borderRadius: 12,
                  backdropFilter: "blur(20px)", boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
                  overflow: "hidden", zIndex: 200, animation: "fadeUp 0.18s ease",
                }}>
                  <div style={{ padding: "12px 14px", borderBottom: `1px solid ${T.border}` }}>
                    <div style={{ fontWeight: 700, color: T.text1, fontSize: 14 }}>{user.name}</div>
                    <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>{user.email}</div>
                  </div>
                  {[
                    { p: "dashboard", label: "Dashboard", icon: "📊" },
                    { p: "profile", label: "Profile", icon: "👤" },
                    { p: "history", label: "History", icon: "📜" },
                  ].map((item) => (
                    <button
                      key={item.p}
                      onClick={() => { setPage(item.p); setShowDropdown(false); }}
                      style={{ width: "100%", padding: "10px 14px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: 13 }}
                    >
                      {item.icon} {item.label}
                    </button>
                  ))}
                  <button
                    onClick={onLogout}
                    style={{ width: "100%", padding: "10px 14px", textAlign: "left", background: "transparent", border: "none", color: T.danger, cursor: "pointer", fontSize: 13, borderTop: `1px solid ${T.border}` }}
                  >
                    🚪 Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-links-desktop" style={{ gap: 8 }}>
              <button onClick={() => setPage("login")} style={{ padding: "6px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "transparent", color: T.text2, border: `1px solid ${T.border2}` }}>
                Log in
              </button>
              <button onClick={() => setPage("signup")} style={{ padding: "6px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700, background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 18px rgba(124,58,237,0.35)" }}>
                Sign up
              </button>
            </div>
          )}
          <button
            className="nav-hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "transparent", border: `1px solid ${T.border2}`, borderRadius: 8, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", color: T.text1, fontSize: 16 }}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "8px 16px 14px", borderTop: `1px solid ${T.border}`, background: "rgba(0,0,0,0.97)" }}>
          {navItem("home", "Home")}
          {navItem("review", "Review")}
          {navItem("visualize", "Visualize")}
          {user && navItem("dashboard", "Dashboard")}
          {!user && (
            <>
              <button onClick={() => { setPage("login"); setMobileOpen(false); }} style={{ padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "transparent", color: T.text2, border: `1px solid ${T.border2}`, textAlign: "left" }}>Log in</button>
              <button onClick={() => { setPage("signup"); setMobileOpen(false); }} style={{ padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, background: T.grad, color: "#fff", border: "none", textAlign: "left" }}>Sign up</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

// =========================================================================
// HOME PAGE
// =========================================================================
const MiniVisualizerPreview = () => {
  const [i, setI] = useState(0);
  const bars = [4, 7, 2, 6, 3];
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % bars.length), 680);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ background: T.bgCard, backdropFilter: "blur(14px)", borderRadius: 16, padding: 24, border: `1px solid ${T.border2}`, width: "100%", maxWidth: 360, boxShadow: "0 28px 48px -18px rgba(0,0,0,0.75)" }}>
      <div style={{ fontSize: 11, fontFamily: T.mono, color: T.violet, letterSpacing: "0.08em", marginBottom: 16, fontWeight: 700 }}>✦ LIVE PREVIEW</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 96 }}>
        {bars.map((h, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              height: `${h * 11}px`,
              borderRadius: "6px 6px 2px 2px",
              background: idx === i ? T.grad : "rgba(124,58,237,0.18)",
              transition: "all 0.35s ease",
              boxShadow: idx === i ? "0 0 14px rgba(124,58,237,0.4)" : "none",
            }}
          />
        ))}
      </div>
      <div style={{ marginTop: 12, fontSize: 12, color: T.text3, fontFamily: T.mono }}>comparing index {i}…</div>
    </div>
  );
};

const HomePage = ({ setPage }) => {
  const features = [
    { icon: "⚡", title: "AI Code Review", desc: "Instant feedback on bugs, best practices, performance and readability across 10+ languages.", page: "review", live: true },
    { icon: "◎", title: "Code Visualizer", desc: "Watch arrays, stacks, queues, trees and graphs come alive step-by-step.", page: "visualize", live: true },
    { icon: "🔄", title: "Code Converter", desc: "Translate between languages — Python ↔ JS, Java ↔ Go, and more.", live: false },
    { icon: "📄", title: "Doc Generator", desc: "Auto-generate README, inline comments and API docs from your codebase.", live: false },
    { icon: "🐛", title: "Debug Assistant", desc: "Paste an error, get root-cause analysis and concrete fix suggestions.", live: false },
    { icon: "📋", title: "Review History", desc: "Save and revisit every review. Track code quality over time.", page: "history", live: true },
  ];

  return (
    <div style={{ minHeight: "100vh", paddingTop: 58, position: "relative", zIndex: 1 }}>
      {/* Hero */}
      <div className="container hero-grid" style={{ padding: "56px 24px 64px", minHeight: "calc(100vh - 58px)" }}>
        <div style={{ animation: "fadeUp 0.7s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 100, background: "rgba(124,58,237,0.14)", border: `1px solid ${T.border2}`, marginBottom: 24 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.violet, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: T.violet, letterSpacing: "0.07em" }}>AI-POWERED DEVELOPER TOOLKIT</span>
          </div>
          <h1 style={{ fontSize: "clamp(34px,5vw,58px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.025em", marginBottom: 18, color: T.text1 }}>
            Code smarter.<br /><GradText>Ship faster.</GradText>
          </h1>
          <p style={{ fontSize: 16, color: T.text2, maxWidth: 420, marginBottom: 32, lineHeight: 1.7 }}>
            CodePrism reviews your code, visualizes logic, and accelerates learning — all powered by AI, built for developers.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={() => setPage("review")}
              style={{ padding: "12px 26px", borderRadius: 10, fontSize: 14, fontWeight: 700, background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 28px rgba(124,58,237,0.45)" }}
            >
              Start Reviewing →
            </button>
            <button
              onClick={() => setPage("visualize")}
              style={{ padding: "12px 26px", borderRadius: 10, fontSize: 14, fontWeight: 600, background: "rgba(124,58,237,0.1)", color: T.text1, border: `1px solid ${T.border2}` }}
            >
              Try Visualizer
            </button>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", animation: "fadeUp 0.9s 0.15s ease both" }}>
          <MiniVisualizerPreview />
        </div>
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(124,58,237,0.28) 30%,rgba(124,58,237,0.45) 50%,rgba(124,58,237,0.28) 70%,transparent)" }} />

      {/* Stats */}
      <div className="grid-4 container" style={{ padding: "2.75rem 24px", justifyItems: "center" }}>
        {[["3+", "AI Tools Live"], ["12+", "Languages"], ["100%", "Free to start"], ["0ms", "Setup time"]].map(([n, l], i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: T.violet }}>{n}</div>
            <div style={{ fontSize: 11, color: T.text3, marginTop: 4, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(124,58,237,0.28) 30%,rgba(124,58,237,0.45) 50%,rgba(124,58,237,0.28) 70%,transparent)" }} />

      {/* Features */}
      <div className="container" style={{ padding: "3.5rem 24px 4rem" }}>
        <div style={{ fontSize: 11, color: T.violet, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, fontFamily: T.mono, fontWeight: 700 }}>Features</div>
        <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, color: T.text1 }}>Everything a dev needs</h2>
        <p style={{ fontSize: 14, color: T.text2, marginBottom: "2.25rem", lineHeight: 1.65, maxWidth: 480 }}>
          Built by devs, for devs. Start with Review and Visualizer — more incoming.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
          {features.map((f, i) => (
            <div
              key={i}
              onClick={() => f.live && f.page && setPage(f.page)}
              style={{
                padding: "1.3rem",
                borderRadius: 14,
                background: T.bgCard,
                border: `1px solid ${T.border}`,
                cursor: f.live && f.page ? "pointer" : "default",
                transition: "all 0.22s",
                animation: `fadeUp ${0.45 + i * 0.07}s ease both`,
                opacity: f.live ? 1 : 0.55,
              }}
              onMouseEnter={(e) => { if (f.live) { e.currentTarget.style.borderColor = T.border2; e.currentTarget.style.transform = "translateY(-3px)"; } }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = "none"; }}
            >
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(124,58,237,0.14)", border: `1px solid ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 12 }}>{f.icon}</div>
              <div style={{
                display: "inline-block", fontSize: 10, padding: "2px 8px", borderRadius: 20, marginBottom: 8,
                background: f.live ? "rgba(16,185,129,0.12)" : "rgba(124,58,237,0.06)",
                color: f.live ? T.success : T.text3,
                border: `1px solid ${f.live ? "rgba(16,185,129,0.28)" : T.border}`,
                fontFamily: T.mono, fontWeight: 600,
              }}>
                {f.live ? "✓ Live" : "Coming soon"}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: T.text1 }}>{f.title}</h3>
              <p style={{ fontSize: 12.5, color: T.text2, lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: "center", padding: "4.5rem 20px 5rem", borderTop: `1px solid ${T.border}`, background: "rgba(124,58,237,0.025)" }}>
        <h2 style={{ fontSize: "clamp(26px,4.5vw,38px)", fontWeight: 800, marginBottom: 10, color: T.text1 }}>
          Ready to <GradText>level up?</GradText>
        </h2>
        <p style={{ color: T.text2, marginBottom: "1.75rem", fontSize: 15 }}>Join developers shipping cleaner code every day.</p>
        <button
          onClick={() => setPage("signup")}
          style={{ padding: "13px 36px", borderRadius: 10, fontSize: 14, fontWeight: 700, background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 36px rgba(124,58,237,0.45)" }}
        >
          Get Started Free →
        </button>
      </div>

      <footer style={{ borderTop: `1px solid ${T.border}`, padding: "1.75rem 24px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: T.text3, flexWrap: "wrap", gap: 10 }}>
        <span style={{ fontWeight: 800, background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>CODEPRISM</span>
        <span>Built by devs, for devs — © 2026</span>
      </footer>
    </div>
  );
};

// =========================================================================
// AUTH PAGE
// =========================================================================
const AuthPage = ({ type, setPage, onAuth }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLogin = type === "login";

  const handleSubmit = async () => {
    if (!form.email || !form.password || (!isLogin && !form.name)) {
      setError("Please fill in all fields");
      return;
    }
    if (!isLogin && form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = isLogin
        ? await AuthAPI.login(form.email, form.password)
        : await AuthAPI.signup(form.name, form.email, form.password);
      localStorage.setItem("cp_token", data.token);
      localStorage.setItem("cp_current_user", JSON.stringify(data.user));
      onAuth(data.user);
      setPage("home");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    background: T.bgInput,
    border: `1px solid ${T.border}`,
    color: T.text1,
    fontSize: 14,
    display: "block",
    marginBottom: 14,
    transition: "all 0.2s",
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 20px 40px", position: "relative", zIndex: 1 }}>
      <div style={{ width: "100%", maxWidth: 400, animation: "fadeUp 0.55s ease both" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ margin: "0 auto 12px", width: 46 }}><Logo size={46} radius={11} /></div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 6, color: T.text1 }}>
            {isLogin ? "Welcome back" : "Create account"}
          </h1>
          <p style={{ color: T.text2, fontSize: 14 }}>
            {isLogin ? "Sign in to your CodePrism account" : "Start reviewing code with AI today"}
          </p>
        </div>

        <div style={{ background: T.bgCard, border: `1px solid ${T.border2}`, borderRadius: 14, padding: 26, boxShadow: "0 18px 50px rgba(0,0,0,0.55)" }}>
          {!isLogin && (
            <>
              <label style={{ fontSize: 11, fontWeight: 700, color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: 5 }}>FULL NAME</label>
              <input style={inputStyle} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </>
          )}
          <label style={{ fontSize: 11, fontWeight: 700, color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: 5 }}>EMAIL</label>
          <input style={inputStyle} type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label style={{ fontSize: 11, fontWeight: 700, color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: 5 }}>PASSWORD</label>
          <input
            style={{ ...inputStyle, marginBottom: 18 }}
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          {error && (
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.28)", borderRadius: 8, padding: "9px 12px", color: T.danger, fontSize: 12, marginBottom: 12 }}>
              ⚠ {error}
            </div>
          )}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
              background: loading ? "rgba(124,58,237,0.2)" : T.grad,
              color: "#fff",
              border: "none",
              boxShadow: loading ? "none" : "0 0 20px rgba(124,58,237,0.35)",
              marginBottom: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {loading ? (<><Spinner /> Processing…</>) : (isLogin ? "Sign in" : "Create account")}
          </button>
          <p style={{ fontSize: 12, color: T.text3, textAlign: "center", lineHeight: 1.5 }}>
            Reviewing & visualizing don’t require an account — sign up only to save history.
          </p>
        </div>

        <p style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: T.text2 }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setPage(isLogin ? "signup" : "login")} style={{ color: T.violet, fontWeight: 700, cursor: "pointer" }}>
            {isLogin ? "Sign up" : "Log in"}
          </span>
        </p>
      </div>
    </div>
  );
};

const LoginToSaveBanner = ({ setPage }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap",
    background: "rgba(124,58,237,0.09)", border: `1px solid ${T.border2}`, borderRadius: 10,
    padding: "9px 14px", fontSize: 12.5, color: T.text2,
  }}>
    <span>💡 Log in to save reviews & visualizations to your history.</span>
    <button
      onClick={() => setPage("login")}
      style={{ background: T.grad, border: "none", color: "#fff", borderRadius: 6, padding: "5px 13px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}
    >
      Log in
    </button>
  </div>
);

// =========================================================================
// REVIEW PAGE
// =========================================================================
const ReviewPage = ({ user, setPage }) => {
  const [code, setCode] = useState(`// Paste your code here and click Review\nfunction greet(name) {\n  console.log("Hello, " + name)\n}\n\ngreet("World");`);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("javascript");
  const [error, setError] = useState("");
  const ref = useRef(null);
  const lines = code.split("\n").length;

  const handleTab = (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const s = e.target.selectionStart;
    const nc = code.substring(0, s) + "  " + code.substring(e.target.selectionEnd);
    setCode(nc);
    setTimeout(() => { ref.current.selectionStart = ref.current.selectionEnd = s + 2; }, 0);
  };

  const handleReview = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setReview("");
    setError("");
    try {
      const data = await apiFetch("/ai/get-review", {
        method: "POST",
        body: JSON.stringify({ prompt: buildReviewPrompt(code, lang) }),
      });
      const text = data.response || "No review returned.";
      setReview(text);

      if (user) {
        try {
          await apiFetch("/history/save", {
            method: "POST",
            body: JSON.stringify({
              type: "review",
              title: `Review — ${lang}`,
              description: text.slice(0, 160),
              code,
              language: lang,
            }),
          });
        } catch (histErr) {
          console.error("History save (review) failed:", histErr);
        }
      }
    } catch (err) {
      setError(err.message || "Review failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const renderReview = (text) =>
    text.split("\n").map((line, i) => {
      if (line.startsWith("##")) {
        return (
          <div key={i} style={{ color: T.violet, fontWeight: 700, fontSize: 13.5, marginTop: 16, marginBottom: 7, fontFamily: T.mono, borderBottom: `1px solid ${T.border}`, paddingBottom: 5 }}>
            {line.replace(/##\s?/, "")}
          </div>
        );
      }
      if (line.startsWith("- ")) {
        return (
          <div key={i} style={{ color: T.text2, fontSize: 12.5, lineHeight: 1.7, display: "flex", gap: 8, marginBottom: 3 }}>
            <span style={{ color: T.sky, flexShrink: 0 }}>›</span>
            <span>{line.slice(2)}</span>
          </div>
        );
      }
      if (!line.trim()) return <div key={i} style={{ height: 7 }} />;
      return <div key={i} style={{ color: T.text2, fontSize: 12.5, lineHeight: 1.7 }}>{line}</div>;
    });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", paddingTop: 58, position: "relative", zIndex: 1 }}>
      {!user && <div style={{ padding: "10px 16px 0" }}><LoginToSaveBanner setPage={setPage} /></div>}

      <div style={{
        height: 48, background: "rgba(8,8,14,0.98)", borderBottom: `1px solid ${T.border}`,
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px",
        flexShrink: 0, flexWrap: "wrap", gap: 8,
      }}>
        <div style={{ padding: "3px 11px", borderRadius: "6px 6px 0 0", background: T.bg, border: `1px solid ${T.border}`, fontSize: 11, fontFamily: T.mono, color: T.sky, fontWeight: 600 }}>
          main.{EXT_MAP[lang] || lang}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ background: "rgba(18,18,28,0.95)", color: T.violet, border: `1px solid ${T.border2}`, borderRadius: 6, padding: "5px 9px", fontSize: 12, fontFamily: T.mono, fontWeight: 600 }}
          >
            {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <button
            onClick={handleReview}
            disabled={loading}
            style={{
              padding: "6px 16px", borderRadius: 7, fontSize: 12, fontWeight: 700,
              background: loading ? "rgba(124,58,237,0.15)" : T.grad, color: "#fff", border: "none",
              letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: 6,
            }}
          >
            {loading ? (<><Spinner size={10} /> REVIEWING…</>) : "REVIEW CODE"}
          </button>
        </div>
      </div>

      <div className="split-panel" style={{ flex: 1, overflow: "hidden" }}>
        <div className="panel-left" style={{ width: "50%", display: "flex", flexDirection: "column", borderRight: `1px solid ${T.border}`, background: "rgba(4,4,9,0.98)" }}>
          <div style={{ display: "flex", flex: 1, overflow: "auto" }}>
            <div style={{ width: 46, minWidth: 46, background: "rgba(8,8,16,0.95)", borderRight: `1px solid ${T.border}`, padding: "12px 0", textAlign: "right", userSelect: "none" }}>
              {Array.from({ length: lines }, (_, i) => (
                <div key={i} style={{ color: T.text3, fontSize: 11.5, fontFamily: T.mono, lineHeight: 1.6, paddingRight: 7, height: 18.4, fontWeight: 500 }}>{i + 1}</div>
              ))}
            </div>
            <textarea
              ref={ref}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleTab}
              spellCheck={false}
              style={{
                flex: 1, background: "transparent", color: T.text1, border: "none", outline: "none",
                resize: "none", padding: "12px 14px", fontSize: 12.5, fontFamily: T.mono, lineHeight: 1.6, caretColor: T.sky,
              }}
            />
          </div>
          <div style={{ height: 22, background: "rgba(8,8,14,0.98)", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 14, padding: "0 14px", fontSize: 11, color: T.text3, fontFamily: T.mono, fontWeight: 500 }}>
            <span>Lines: {lines}</span>
            <span>Lang: {lang}</span>
            <span>UTF-8</span>
          </div>
        </div>

        <div className="panel-right" style={{ width: "50%", display: "flex", flexDirection: "column", background: "rgba(4,4,9,0.98)" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 18, borderLeft: `1px solid ${T.border}` }}>
            {!review && !loading && !error && (
              <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: 0.45 }}>
                <div style={{ fontSize: 28, animation: "float 3s ease-in-out infinite", fontFamily: T.mono, color: T.violet }}>[ ]</div>
                <div style={{ color: T.text3, fontSize: 12, textAlign: "center", lineHeight: 1.75, fontFamily: T.mono }}>
                  Paste code on the left<br />then click <strong style={{ color: T.sky }}>REVIEW CODE</strong>
                </div>
              </div>
            )}
            {loading && (
              <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
                <Spinner size={32} color={T.sky} />
                <div style={{ color: T.sky, fontSize: 11, letterSpacing: "0.12em", fontFamily: T.mono, fontWeight: 600 }}>ANALYZING CODE…</div>
              </div>
            )}
            {error && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.28)", borderRadius: 8, padding: "12px 14px", color: T.danger, fontSize: 12.5 }}>
                ⚠ {error}
              </div>
            )}
            {review && !loading && <div>{renderReview(review)}</div>}
          </div>
          <div style={{ height: 22, background: "rgba(8,8,14,0.98)", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 7, padding: "0 14px", justifyContent: "flex-end", fontSize: 11, color: T.text3, fontFamily: T.mono, fontWeight: 500 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: review ? T.success : loading ? T.warn : T.text3 }} />
            <span>{review ? "Review ready" : loading ? "Processing…" : "Awaiting review"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// VISUALIZER COMPONENTS
// =========================================================================
const GenericStepViz = ({ step }) => {
  if (!step) return null;
  const vars = step.variables && typeof step.variables === "object" ? Object.entries(step.variables) : [];
  return (
    <div style={{ width: "100%" }}>
      {step.description && <div style={{ color: T.text1, fontSize: 13, marginBottom: 10, lineHeight: 1.55 }}>{step.description}</div>}
      {step.output && (
        <div style={{ fontFamily: T.mono, fontSize: 12, color: T.sky, background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.18)", borderRadius: 8, padding: "7px 11px", marginBottom: 10 }}>
          → {String(step.output)}
        </div>
      )}
      {vars.length > 0 && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {vars.map(([k, v]) => (
            <div key={k} style={{ fontFamily: T.mono, fontSize: 11, color: T.text2, background: "rgba(124,58,237,0.07)", border: `1px solid ${T.border}`, borderRadius: 6, padding: "3px 9px" }}>
              <span style={{ color: T.violet }}>{k}</span> = {JSON.stringify(v)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ArrayVizBE = ({ step }) => {
  const arr = step?.arrayState || [];
  const hi = step?.highlightIndices || [];
  const color = (idx) => (hi.includes(idx) ? (step.swapped ? T.danger : T.warn) : T.violet);
  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap", justifyContent: "center", padding: 8 }}>
        {arr.map((v, idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: T.mono, fontWeight: 700, fontSize: 16,
              background: `${color(idx)}20`, border: `2px solid ${color(idx)}`, color: T.text1, transition: "all 0.3s ease",
            }}>
              {v}
            </div>
            <span style={{ fontFamily: T.mono, fontSize: 10, color: T.text3 }}>{idx}</span>
          </div>
        ))}
      </div>
      <GenericStepViz step={step} />
    </div>
  );
};

const StackVizBE = ({ step }) => {
  const stack = step?.stackState || [];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column-reverse", gap: 5, minHeight: 54 }}>
        {stack.length === 0 && <div style={{ width: 72, height: 46, borderRadius: 8, border: `2px dashed ${T.border2}` }} />}
        {stack.map((v, idx) => {
          const isTop = idx === stack.length - 1;
          return (
            <div key={idx} style={{
              width: 72, height: 42, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: T.mono, fontWeight: 700, fontSize: 15,
              background: isTop ? "rgba(56,189,248,0.14)" : "rgba(124,58,237,0.11)",
              border: `2px solid ${isTop ? T.sky : T.border2}`, color: T.text1,
            }}>
              {v}
            </div>
          );
        })}
      </div>
      <GenericStepViz step={step} />
    </div>
  );
};

const QueueVizBE = ({ step }) => {
  const queue = step?.queueState || [];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <span style={{ fontSize: 10, color: T.text3, fontFamily: T.mono }}>front</span>
        {queue.length === 0 && <div style={{ width: 52, height: 52, borderRadius: 8, border: `2px dashed ${T.border2}` }} />}
        {queue.map((v, idx) => (
          <div key={idx} style={{
            width: 52, height: 52, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: T.mono, fontWeight: 700, fontSize: 15,
            background: idx === 0 ? "rgba(56,189,248,0.14)" : "rgba(124,58,237,0.11)",
            border: `2px solid ${idx === 0 ? T.sky : T.border2}`, color: T.text1,
          }}>
            {v}
          </div>
        ))}
        <span style={{ fontSize: 10, color: T.text3, fontFamily: T.mono }}>rear</span>
      </div>
      <GenericStepViz step={step} />
    </div>
  );
};

const GraphVizBE = ({ data, step }) => {
  const nodes = data?.nodes || [];
  const edges = data?.edges || [];
  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const visited = step?.visitedNodes || [];
  const currentEdge = step?.currentEdge;

  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", width: "100%" }}>
      <svg viewBox="0 0 600 300" style={{ width: "100%", maxWidth: 400, height: 200, flexShrink: 0 }}>
        {edges.map((e, i) => {
          const a = nodeById[e.from], b = nodeById[e.to];
          if (!a || !b) return null;
          const isActive = currentEdge && ((currentEdge.from === e.from && currentEdge.to === e.to) || (currentEdge.from === e.to && currentEdge.to === e.from));
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isActive ? T.sky : T.border2} strokeWidth={isActive ? 3 : 2} style={{ transition: "all 0.28s ease" }} />;
        })}
        {nodes.map((n) => {
          const isVisited = visited.includes(n.id);
          const isCurrent = currentEdge && currentEdge.to === n.id;
          const fill = isCurrent ? T.sky : isVisited ? T.success : T.violet;
          return (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={17} fill={fill} opacity={isVisited || isCurrent ? 1 : 0.55} style={{ transition: "all 0.3s ease" }} />
              <text x={n.x} y={n.y + 4.5} textAnchor="middle" fontSize={11} fontFamily={T.mono} fill="#000" fontWeight={700}>{n.label ?? n.id}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ flex: 1, minWidth: 150 }}>
        {step?.queue && (
          <div style={{ fontFamily: T.mono, fontSize: 12, color: T.text2, marginBottom: 8 }}>
            <span style={{ color: T.text3 }}>queue: </span>[{step.queue.join(", ")}]
          </div>
        )}
        <GenericStepViz step={step} />
      </div>
    </div>
  );
};

const VisualizerPage = ({ user, setPage }) => {
  const [code, setCode] = useState(`// Bubble Sort — try editing the array!\nfunction bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n - 1; i++) {\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j+1]) {\n        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}\n\nconst array = [5, 3, 8, 1, 9, 2];\nbubbleSort(array);`);
  const [lang, setLang] = useState("javascript");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [curStep, setCurStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playRef = useRef(null);

  const handleVisualize = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setResult(null);
    setPlaying(false);
    setError("");
    try {
      const data = await apiFetch("/api/visualize", {
        method: "POST",
        body: JSON.stringify({ code, language: lang }),
      });
      setResult(data);
      setCurStep(0);
      if (user) {
        try {
          await apiFetch("/history/save", {
            method: "POST",
            body: JSON.stringify({
              type: "visualize",
              title: `Visualization — ${data.type || "code"}`,
              description: data.description || "",
              code,
              language: lang,
            }),
          });
        } catch (histErr) {
          console.error("History save (visualize) failed:", histErr);
        }
      }
    } catch (err) {
      setError(err.message || "Visualization failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (playing && result?.steps?.length) {
      playRef.current = setInterval(() => {
        setCurStep((s) => {
          if (s >= result.steps.length - 1) {
            setPlaying(false);
            return s;
          }
          return s + 1;
        });
      }, 850);
    }
    return () => clearInterval(playRef.current);
  }, [playing, result]);

  const steps = result?.steps || [];
  const step = steps[curStep];
  const hasNodes = !!(result?.data?.nodes && result?.data?.edges);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", paddingTop: 58, position: "relative", zIndex: 1 }}>
      {!user && <div style={{ padding: "10px 16px 0" }}><LoginToSaveBanner setPage={setPage} /></div>}

      <div style={{
        height: 48, background: "rgba(8,8,14,0.98)", borderBottom: `1px solid ${T.border}`,
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexWrap: "wrap", gap: 8,
      }}>
        <span style={{ fontSize: 11, color: T.text2, fontWeight: 600, fontFamily: T.mono }}>
          Code Visualizer — AI detects array / stack / queue / linked list / tree / graph
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ background: "rgba(18,18,28,0.95)", color: T.violet, border: `1px solid ${T.border2}`, borderRadius: 6, padding: "5px 9px", fontSize: 12, fontFamily: T.mono, fontWeight: 600 }}
          >
            {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <button
            onClick={handleVisualize}
            disabled={loading}
            style={{
              padding: "6px 18px", borderRadius: 7, fontSize: 12, fontWeight: 700,
              background: loading ? "rgba(124,58,237,0.15)" : T.grad, color: "#fff", border: "none",
            }}
          >
            {loading ? "ANALYZING…" : "VISUALIZE"}
          </button>
        </div>
      </div>

      <div className="split-panel" style={{ flex: 1, overflow: "hidden" }}>
        <div className="panel-left" style={{ width: "45%", borderRight: `1px solid ${T.border}`, background: "rgba(4,4,9,0.98)", padding: 16 }}>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            style={{ width: "100%", height: "100%", background: "transparent", color: T.text1, border: "none", outline: "none", fontFamily: T.mono, fontSize: 12, resize: "none", lineHeight: 1.55 }}
          />
        </div>
        <div className="panel-right" style={{ width: "55%", padding: 18, background: "rgba(4,4,9,0.98)", overflow: "auto" }}>
          {loading && (
            <div style={{ textAlign: "center", padding: 48 }}>
              <Spinner size={32} color={T.violet} />
              <p style={{ marginTop: 14, color: T.text3, fontSize: 13 }}>Asking the AI to trace this code…</p>
            </div>
          )}
          {error && !loading && (
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.28)", borderRadius: 8, padding: "12px 14px", color: T.danger, fontSize: 12.5 }}>
              ⚠ {error}
            </div>
          )}
          {result && !loading && (
            <div>
              <h3 style={{ color: T.violet, marginBottom: 6, fontWeight: 700, textTransform: "capitalize", fontSize: 16 }}>{result.title || result.type}</h3>
              {result.description && <p style={{ color: T.text3, fontSize: 12, marginBottom: 14 }}>{result.description}</p>}
              <div style={{
                background: T.bgCard, borderRadius: 12, padding: 16, marginBottom: 14,
                border: `1px solid ${T.border2}`, minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {!step && <div style={{ color: T.text3, fontSize: 12 }}>No steps returned for this code.</div>}
                {step && result.type === "array" && <ArrayVizBE step={step} />}
                {step && result.type === "stack" && <StackVizBE step={step} />}
                {step && result.type === "queue" && <QueueVizBE step={step} />}
                {step && hasNodes && (result.type === "graph" || result.type === "tree") && <GraphVizBE data={result.data} step={step} />}
                {step && !["array", "stack", "queue"].includes(result.type) && !hasNodes && <GenericStepViz step={step} />}
              </div>
              {steps.length > 0 && (
                <div style={{ display: "flex", gap: 8, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
                  <button
                    onClick={() => { setPlaying(false); setCurStep(Math.max(0, curStep - 1)); }}
                    disabled={curStep === 0}
                    style={{ padding: "5px 13px", borderRadius: 6, background: "rgba(124,58,237,0.18)", border: `1px solid ${T.border}`, color: curStep === 0 ? T.text3 : T.text1, fontWeight: 600, fontSize: 12 }}
                  >
                    Prev
                  </button>
                  <button
                    onClick={() => setPlaying((p) => !p)}
                    style={{ padding: "5px 16px", borderRadius: 6, background: T.grad, border: "none", color: "#fff", fontWeight: 700, fontSize: 12 }}
                  >
                    {playing ? "Pause" : "Play"}
                  </button>
                  <span style={{ padding: "5px 12px", color: T.text2, fontFamily: T.mono, fontSize: 12, fontWeight: 600 }}>
                    {curStep + 1} / {steps.length}
                  </span>
                  <button
                    onClick={() => { setPlaying(false); setCurStep(Math.min(steps.length - 1, curStep + 1)); }}
                    disabled={curStep === steps.length - 1}
                    style={{ padding: "5px 13px", borderRadius: 6, background: "rgba(124,58,237,0.18)", border: `1px solid ${T.border}`, color: curStep === steps.length - 1 ? T.text3 : T.text1, fontWeight: 600, fontSize: 12 }}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
          {!result && !loading && !error && (
            <div style={{ textAlign: "center", padding: 48, color: T.text3, fontSize: 13, lineHeight: 1.75 }}>
              Paste array, stack, queue, linked list, tree, or graph code on the left,<br />
              pick a language, then click <strong style={{ color: T.sky }}>VISUALIZE</strong>.<br />
              The AI traces the code and returns real step-by-step state.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// DASHBOARD
// =========================================================================
const DashboardPage = ({ user, setPage }) => {
  const [stats, setStats] = useState({ reviews: 0, visualizations: 0, lastActive: null });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const data = await apiFetch("/history");
        const items = Array.isArray(data) ? data : (data.items || data.history || []);
        const reviews = items.filter((i) => i.type === "review").length;
        const visualizations = items.filter((i) => i.type === "visualize").length;
        setStats({
          reviews,
          visualizations,
          lastActive: items[0]?.createdAt || items[0]?.date || null,
        });
        setRecent(items.slice(0, 6));
      } catch {
        // Backend may not be up — show empty state gracefully
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: 90, position: "relative", zIndex: 1 }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h1 style={{ color: T.text1, fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Dashboard</h1>
          <p style={{ color: T.text2, marginBottom: 20 }}>Please log in to view your dashboard.</p>
          <button onClick={() => setPage("login")} style={{ padding: "10px 24px", borderRadius: 8, background: T.grad, color: "#fff", border: "none", fontWeight: 700 }}>
            Log in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", paddingTop: 80, paddingBottom: 48, position: "relative", zIndex: 1 }}>
      <div className="container">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ color: T.text1, fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Hey, {user.name?.split(" ")[0] || "dev"} 👋</h1>
          <p style={{ color: T.text3, fontSize: 14 }}>Here’s a snapshot of your CodePrism activity.</p>
        </div>

        <div className="grid-4" style={{ marginBottom: 28 }}>
          {[
            { label: "Reviews", value: loading ? "—" : stats.reviews, icon: "⚡" },
            { label: "Visualizations", value: loading ? "—" : stats.visualizations, icon: "◎" },
            { label: "Total actions", value: loading ? "—" : stats.reviews + stats.visualizations, icon: "📈" },
            { label: "Status", value: "Active", icon: "●" },
          ].map((s, i) => (
            <Card key={i} style={{ textAlign: "center", padding: "1.35rem 1rem" }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: T.violet }}>{s.value}</div>
              <div style={{ fontSize: 11, color: T.text3, marginTop: 4, letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 600 }}>{s.label}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }} className="dash-grid">
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: T.text1 }}>Recent activity</h3>
              <button onClick={() => setPage("history")} style={{ fontSize: 12, color: T.violet, background: "transparent", border: "none", fontWeight: 600 }}>
                View all →
              </button>
            </div>
            {loading && <div style={{ color: T.text3, fontSize: 13, padding: "20px 0", textAlign: "center" }}><Spinner /> Loading…</div>}
            {!loading && recent.length === 0 && (
              <div style={{ color: T.text3, fontSize: 13, padding: "24px 0", textAlign: "center", lineHeight: 1.6 }}>
                No activity yet.<br />
                <button onClick={() => setPage("review")} style={{ marginTop: 10, padding: "6px 14px", borderRadius: 6, background: T.grad, color: "#fff", border: "none", fontSize: 12, fontWeight: 600 }}>
                  Start a review
                </button>
              </div>
            )}
            {!loading && recent.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < recent.length - 1 ? `1px solid ${T.border}` : "none" }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 8, background: "rgba(124,58,237,0.12)", border: `1px solid ${T.border2}`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0,
                }}>
                  {item.type === "review" ? "⚡" : "◎"}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.text1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {item.title || (item.type === "review" ? "Code review" : "Visualization")}
                  </div>
                  <div style={{ fontSize: 11, color: T.text3, marginTop: 1 }}>
                    {item.language || "—"} · {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "recent"}
                  </div>
                </div>
              </div>
            ))}
          </Card>

          <Card>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: T.text1, marginBottom: 14 }}>Quick actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { label: "New code review", page: "review", icon: "⚡" },
                { label: "Open visualizer", page: "visualize", icon: "◎" },
                { label: "View full history", page: "history", icon: "📜" },
                { label: "Edit profile", page: "profile", icon: "👤" },
              ].map((a) => (
                <button
                  key={a.page}
                  onClick={() => setPage(a.page)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "11px 14px",
                    borderRadius: 9, background: "rgba(124,58,237,0.08)", border: `1px solid ${T.border}`,
                    color: T.text1, fontSize: 13, fontWeight: 600, textAlign: "left",
                  }}
                >
                  <span>{a.icon}</span> {a.label}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// PROFILE
// =========================================================================
const ProfilePage = ({ user, onAuth, setPage }) => {
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: 90, position: "relative", zIndex: 1 }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ color: T.text2 }}>Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    if (!name.trim()) return;
    setSaving(true);
    setMsg("");
    try {
      // Optimistic local update (backend endpoint may vary)
      const updated = { ...user, name: name.trim() };
      localStorage.setItem("cp_current_user", JSON.stringify(updated));
      onAuth(updated);
      setMsg("Profile updated");
    } catch {
      setMsg("Could not save changes");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", paddingTop: 80, paddingBottom: 48, position: "relative", zIndex: 1 }}>
      <div className="container" style={{ maxWidth: 520 }}>
        <h1 style={{ color: T.text1, fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Profile</h1>
        <p style={{ color: T.text3, fontSize: 14, marginBottom: 28 }}>Manage your account details.</p>

        <Card style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%", background: T.grad,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, fontWeight: 700, color: "#fff", border: `2px solid ${T.border2}`,
            }}>
              {user.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div>
              <div style={{ fontWeight: 700, color: T.text1, fontSize: 16 }}>{user.name}</div>
              <div style={{ fontSize: 13, color: T.text3 }}>{user.email}</div>
            </div>
          </div>

          <label style={{ fontSize: 11, fontWeight: 700, color: T.text2, letterSpacing: "0.05em", display: "block", marginBottom: 5 }}>DISPLAY NAME</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%", padding: "11px 14px", borderRadius: 9, background: T.bgInput,
              border: `1px solid ${T.border}`, color: T.text1, fontSize: 14, marginBottom: 16,
            }}
          />

          <label style={{ fontSize: 11, fontWeight: 700, color: T.text2, letterSpacing: "0.05em", display: "block", marginBottom: 5 }}>EMAIL</label>
          <input
            value={user.email}
            disabled
            style={{
              width: "100%", padding: "11px 14px", borderRadius: 9, background: "rgba(20,20,28,0.4)",
              border: `1px solid ${T.border}`, color: T.text3, fontSize: 14, marginBottom: 20,
            }}
          />

          {msg && (
            <div style={{
              background: msg.includes("updated") ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
              border: `1px solid ${msg.includes("updated") ? "rgba(16,185,129,0.28)" : "rgba(239,68,68,0.28)"}`,
              borderRadius: 8, padding: "8px 12px", color: msg.includes("updated") ? T.success : T.danger,
              fontSize: 12, marginBottom: 14,
            }}>
              {msg}
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={saving || name.trim() === user.name}
            style={{
              padding: "10px 22px", borderRadius: 9, fontSize: 13, fontWeight: 700,
              background: T.grad, color: "#fff", border: "none",
              opacity: saving || name.trim() === user.name ? 0.5 : 1,
            }}
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </Card>
      </div>
    </div>
  );
};

// =========================================================================
// HISTORY
// =========================================================================
const HistoryPage = ({ user, setPage }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const data = await apiFetch("/history");
        const list = Array.isArray(data) ? data : (data.items || data.history || []);
        setItems(list);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: 90, position: "relative", zIndex: 1 }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ color: T.text2 }}>Please log in to view history.</p>
        </div>
      </div>
    );
  }

  const filtered = filter === "all" ? items : items.filter((i) => i.type === filter);

  return (
    <div style={{ minHeight: "100vh", paddingTop: 80, paddingBottom: 48, position: "relative", zIndex: 1 }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 14, marginBottom: 24 }}>
          <div>
            <h1 style={{ color: T.text1, fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Activity History</h1>
            <p style={{ color: T.text3, fontSize: 14 }}>All your reviews and visualizations in one place.</p>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["all", "review", "visualize"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "6px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600,
                  background: filter === f ? "rgba(124,58,237,0.22)" : "transparent",
                  color: filter === f ? T.violet : T.text2,
                  border: `1px solid ${filter === f ? T.border2 : T.border}`,
                  textTransform: "capitalize",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div style={{ textAlign: "center", padding: 48, color: T.text3 }}>
            <Spinner size={28} /> <div style={{ marginTop: 12 }}>Loading history…</div>
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <Card style={{ textAlign: "center", padding: "48px 24px" }}>
            <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.5 }}>📜</div>
            <p style={{ color: T.text2, marginBottom: 16 }}>No activity found.</p>
            <button onClick={() => setPage("review")} style={{ padding: "9px 20px", borderRadius: 8, background: T.grad, color: "#fff", border: "none", fontWeight: 700, fontSize: 13 }}>
              Start reviewing
            </button>
          </Card>
        )}

        {!loading && filtered.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map((item, i) => (
              <Card key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 16px" }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: "rgba(124,58,237,0.12)",
                  border: `1px solid ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, flexShrink: 0,
                }}>
                  {item.type === "review" ? "⚡" : "◎"}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                    <div style={{ fontWeight: 700, color: T.text1, fontSize: 14 }}>{item.title || (item.type === "review" ? "Code review" : "Visualization")}</div>
                    <div style={{ fontSize: 11, color: T.text3, fontFamily: T.mono }}>
                      {item.createdAt ? new Date(item.createdAt).toLocaleString() : "—"}
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: T.text3, marginTop: 3 }}>
                    <span style={{ color: T.violet, fontFamily: T.mono }}>{item.language || "—"}</span>
                    {item.description && <> · {item.description.slice(0, 90)}{item.description.length > 90 ? "…" : ""}</>}
                  </div>
                  {item.code && (
                    <pre style={{
                      marginTop: 8, padding: "8px 10px", borderRadius: 7, background: "rgba(0,0,0,0.35)",
                      border: `1px solid ${T.border}`, fontSize: 11, fontFamily: T.mono, color: T.text2,
                      overflow: "auto", maxHeight: 72, whiteSpace: "pre-wrap",
                    }}>
                      {item.code.slice(0, 220)}{item.code.length > 220 ? "…" : ""}
                    </pre>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// =========================================================================
// APP
// =========================================================================
const App = () => {
  const [page, setPage] = useState(() => {
    const saved = sessionStorage.getItem("currentPage");
    return saved && PERSISTENT_PAGES.includes(saved) ? saved : "home";
  });
  const [user, setUser] = useState(() => {
    if (!getToken()) return null;
    try { return JSON.parse(localStorage.getItem("cp_current_user")); } catch { return null; }
  });

  const setPageAndPersist = (newPage) => {
    setPage(newPage);
    sessionStorage.setItem("currentPage", newPage);
  };

  const onAuth = (u) => setUser(u);

  const onLogout = () => {
    localStorage.removeItem("cp_current_user");
    localStorage.removeItem("cp_token");
    sessionStorage.removeItem("currentPage");
    setUser(null);
    setPage("home");
  };

  return (
    <>
      <GlobalStyles />
      <MeshBg />
      <Navbar page={page} setPage={setPageAndPersist} user={user} onLogout={onLogout} />
      {page === "home" && <HomePage setPage={setPageAndPersist} />}
      {page === "login" && <AuthPage type="login" setPage={setPageAndPersist} onAuth={onAuth} />}
      {page === "signup" && <AuthPage type="signup" setPage={setPageAndPersist} onAuth={onAuth} />}
      {page === "review" && <ReviewPage user={user} setPage={setPageAndPersist} />}
      {page === "visualize" && <VisualizerPage user={user} setPage={setPageAndPersist} />}
      {page === "dashboard" && <DashboardPage user={user} setPage={setPageAndPersist} />}
      {page === "profile" && <ProfilePage user={user} onAuth={onAuth} setPage={setPageAndPersist} />}
      {page === "history" && <HistoryPage user={user} setPage={setPageAndPersist} />}
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
export default App;
