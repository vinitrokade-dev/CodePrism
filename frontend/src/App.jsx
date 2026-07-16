import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import ReactDOM from "react-dom/client";

// =========================================================================
// THEME / CONSTANTS
// =========================================================================
const T = {
  bg: "#05050f", bgCard: "rgba(12,10,30,0.85)", bgInput: "rgba(15,12,35,0.9)",
  border: "rgba(120,80,255,0.18)", border2: "rgba(120,80,255,0.38)",
  purple: "#7c3aed", violet: "#a855f7", blue: "#3b82f6", sky: "#38bdf8",
  text1: "#ede9fe", text2: "#a78bfa", text3: "#4c3d7a",
  mono: "'Fira Code', 'JetBrains Mono', monospace",
  sans: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  display: "'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif",
  grad: "linear-gradient(135deg,#6d28d9,#3b82f6)", gradText: "linear-gradient(90deg,#a78bfa,#38bdf8)",
  success: "#20d9a0", danger: "#f87171", warn: "#f59e0b",
};

const LANGUAGES = ["javascript", "python", "typescript", "java", "html", "css", "cpp", "sql", "bash", "json"];
const EXT_MAP = { javascript: "js", typescript: "ts", python: "py", cpp: "cpp", java: "java", html: "html", css: "css", sql: "sql", bash: "sh", json: "json" };
const PERSISTENT_PAGES = ["review", "visualize", "profile", "history", "dashboard"];

// =========================================================================
// API LAYER — talks to the real Express backend. Change API_BASE if your
// server runs somewhere other than localhost:3000.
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
  } catch (networkErr) {
    throw new Error(`Can't reach the server at ${API_BASE}. Is your backend running?`);
  }

  let data = null;
  try { data = await res.json(); } catch { /* no/invalid JSON body */ }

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
// GLOBAL STYLES (fonts, resets, responsive helpers)
// =========================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Fira+Code:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { -webkit-text-size-adjust: 100%; }
    body { background: #05050f; color: #ede9fe; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; overflow-x: hidden; }
    h1, h2, h3, .display { font-family: 'Space Grotesk', system-ui, sans-serif; }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 4px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes orb { 0%,100% { transform: translate(0,0); } 33% { transform: translate(30px,-20px); } 66% { transform: translate(-20px,15px); } }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
    input, textarea, select { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; outline: none; }
    button { cursor: pointer; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
    .mono { font-family: 'Fira Code', monospace; }
    a { color: inherit; }

    /* ---- layout helpers ---- */
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; align-items: center; gap: 48px; }
    .split-panel { display: flex; height: 100%; }
    .nav-links-desktop { display: flex; gap: 4px; }
    .nav-hamburger { display: none; }
    .mobile-menu { display: none; }
    .dash-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 16px; }
    .dash-grid-rev { display: grid; grid-template-columns: 1fr 1.4fr; gap: 16px; }

    @media (max-width: 900px) {
      .hero-grid { grid-template-columns: 1fr; gap: 32px; }
      .grid-2 { grid-template-columns: 1fr; }
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
      .nav-links-desktop { display: none; }
      .nav-hamburger { display: flex; }
      .split-panel { flex-direction: column; }
      .split-panel > div { width: 100% !important; }
      .split-panel .panel-left { height: 45vh; }
      .split-panel .panel-right { height: 55vh; }
      .dash-grid, .dash-grid-rev { grid-template-columns: 1fr; }
    }
    @media (max-width: 560px) {
      .grid-4 { grid-template-columns: 1fr 1fr; }
      .container { padding: 0 16px; }
    }
  `}</style>
);

// =========================================================================
// SHARED BITS
// =========================================================================
const MeshBg = () => (
  <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
    <div style={{ position: "absolute", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.28) 0%,transparent 70%)", top: "-200px", left: "-100px", animation: "orb 12s ease-in-out infinite" }} />
    <div style={{ position: "absolute", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.18) 0%,transparent 70%)", bottom: "-150px", right: "-100px", animation: "orb 15s ease-in-out infinite reverse" }} />
    <div style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(168,85,247,0.15) 0%,transparent 70%)", top: "40%", left: "40%", animation: "orb 10s ease-in-out infinite 3s" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(120,80,255,0.07) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
  </div>
);

const GradText = ({ children }) => (
  <span className="display" style={{ background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{children}</span>
);

// Logomark: a prism splitting a single beam of light into three —
// a literal read on "CodePrism", instead of a generic initials badge.
const Logo = ({ size = 32, radius = 8 }) => (
  <div style={{ width: `${size}px`, height: `${size}px`, borderRadius: `${radius}px`, background: "#0b0820", border: `1px solid ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 0 14px rgba(124,58,237,0.35)" }}>
    <svg viewBox="0 0 32 32" width={size * 0.72} height={size * 0.72}>
      <defs>
        <linearGradient id="prismFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      {/* incoming beam */}
      <line x1="1" y1="16" x2="11" y2="16" stroke="#f5f3ff" strokeWidth="2" strokeLinecap="round" />
      {/* prism */}
      <polygon points="14,6 24,16 14,26" fill="url(#prismFace)" stroke="#c4b5fd" strokeWidth="1" strokeLinejoin="round" />
      {/* refracted beams */}
      <line x1="21" y1="12.5" x2="31" y2="7" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="16" x2="31" y2="16" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
      <line x1="21" y1="19.5" x2="31" y2="25" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </div>
);

// =========================================================================
// NAVBAR (responsive, with mobile hamburger)
// =========================================================================
const Navbar = ({ page, setPage, user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setShowDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItem = (p, l) => (
    <button key={p} onClick={() => { setPage(p); setMobileOpen(false); }} style={{ padding: "6px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: page === p ? "rgba(124,58,237,0.2)" : "transparent", color: page === p ? T.violet : T.text2, border: page === p ? `1px solid ${T.border2}` : "1px solid transparent", transition: "all 0.2s", textAlign: "left" }}>{l}</button>
  );

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(5,5,15,0.9)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", height: "60px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
            <Logo size={32} radius={8} />
            <span className="display" style={{ fontSize: "18px", fontWeight: "700", letterSpacing: "0.01em", background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>CodePrism</span>
          </div>
          <div className="nav-links-desktop">
            {navItem("home", "Home")}
            {navItem("review", "Review")}
            {navItem("visualize", "Visualize")}
            {user && navItem("dashboard", "Dashboard")}
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {user ? (
            <div style={{ position: "relative" }} ref={dropdownRef}>
              <div onClick={() => setShowDropdown(!showDropdown)} style={{ width: "38px", height: "38px", borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: `2px solid ${T.border2}` }}>
                <span style={{ fontSize: "16px", fontWeight: "700", color: "#fff" }}>{user.name?.charAt(0).toUpperCase() || "U"}</span>
              </div>
              {showDropdown && (
                <div style={{ position: "absolute", top: "50px", right: 0, width: "220px", background: T.bgCard, border: `1px solid ${T.border2}`, borderRadius: "12px", backdropFilter: "blur(20px)", boxShadow: "0 20px 40px rgba(0,0,0,0.3)", overflow: "hidden", zIndex: 200, animation: "fadeUp 0.2s ease" }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}` }}>
                    <div style={{ fontWeight: "700", color: T.text1 }}>{user.name}</div>
                    <div style={{ fontSize: "11px", color: T.text3 }}>{user.email}</div>
                  </div>
                  <button onClick={() => { setPage("dashboard"); setShowDropdown(false); }} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px" }}>Dashboard</button>
                  <button onClick={() => { setPage("profile"); setShowDropdown(false); }} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px" }}>Profile</button>
                  <button onClick={() => { setPage("history"); setShowDropdown(false); }} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px" }}>Activity History</button>
                  <button onClick={onLogout} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.danger, cursor: "pointer", fontSize: "13px", borderTop: `1px solid ${T.border}` }}>Log out</button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-links-desktop" style={{ gap: "10px" }}>
              <button onClick={() => setPage("login")} style={{ padding: "7px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: "transparent", color: T.text2, border: `1px solid ${T.border2}` }}>Log in</button>
              <button onClick={() => setPage("signup")} style={{ padding: "7px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 20px rgba(99,60,255,0.4)" }}>Sign up</button>
            </div>
          )}
          <button className="nav-hamburger" onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "transparent", border: `1px solid ${T.border2}`, borderRadius: "8px", width: "38px", height: "38px", alignItems: "center", justifyContent: "center", color: T.text1, fontSize: "18px" }}>
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="mobile-menu" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "10px 20px 18px", borderTop: `1px solid ${T.border}` }}>
          {navItem("home", "Home")}
          {navItem("review", "Review")}
          {navItem("visualize", "Visualize")}
          {user && navItem("dashboard", "Dashboard")}
          {!user && (
            <>
              <button onClick={() => { setPage("login"); setMobileOpen(false); }} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: "transparent", color: T.text2, border: `1px solid ${T.border2}`, textAlign: "left" }}>Log in</button>
              <button onClick={() => { setPage("signup"); setMobileOpen(false); }} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", textAlign: "left" }}>Sign up</button>
            </>
          )}
        </div>
      )}
      <style>{`@media (max-width: 900px) { .mobile-menu { display: flex; } .nav-hamburger { display: flex; } }`}</style>
    </nav>
  );
};

// =========================================================================
// HOME PAGE
// =========================================================================
const HomePage = ({ setPage }) => {
  const features = [
    { icon: "", title: "AI Code Review", desc: "Instant review — bugs, best practices, performance across 10+ languages.", page: "review", live: true },
    { icon: "", title: "Code Visualizer", desc: "Watch data structures come alive — arrays, trees, graphs and linked lists.", page: "visualize", live: true },
    { icon: "", title: "Code Converter", desc: "Translate between languages — Python to JS, Java to Go, and more.", live: false },
    { icon: "", title: "Doc Generator", desc: "Auto-generate README, inline comments, and API docs from your codebase.", live: false },
    { icon: "", title: "Debug Assistant", desc: "Paste your error, get root cause analysis and fix suggestions instantly.", live: false },
    { icon: "", title: "Review History", desc: "Save and revisit all past reviews. Track your code quality over time.", live: true },
  ];

  return (
    <div style={{ minHeight: "100vh", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      <div className="container hero-grid" style={{ padding: "64px 24px 72px", minHeight: "calc(100vh - 60px)" }}>
        <div style={{ animation: "fadeUp 0.8s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "100px", background: "rgba(124,58,237,0.12)", border: `1px solid ${T.border2}`, marginBottom: "28px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: T.violet, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: "11px", fontWeight: "700", color: T.violet, letterSpacing: "0.08em" }}>AI-POWERED DEVELOPER TOOLKIT</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px,5vw,64px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-0.02em", marginBottom: "20px" }}>Code smarter.<br /><GradText>Ship faster.</GradText></h1>
          <p style={{ fontSize: "16px", color: T.text2, maxWidth: "440px", marginBottom: "40px", lineHeight: "1.75" }}>CodePrism reviews your code, visualizes logic, and accelerates learning — all powered by AI, built for developers.</p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <button onClick={() => setPage("review")} style={{ padding: "13px 28px", borderRadius: "12px", fontSize: "15px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 32px rgba(99,60,255,0.5)" }}>Start Reviewing</button>
            <button onClick={() => setPage("visualize")} style={{ padding: "13px 28px", borderRadius: "12px", fontSize: "15px", fontWeight: "600", background: "rgba(255,255,255,0.04)", color: T.text1, border: `1px solid ${T.border2}` }}>Try Visualizer</button>
          </div>
        </div>
        <div style={{ position: "relative", minHeight: "260px", animation: "fadeUp 1s 0.2s ease both", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <MiniVisualizerPreview />
        </div>
      </div>
      <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.5) 30%,rgba(99,102,241,0.7) 50%,rgba(59,130,246,0.5) 70%,transparent)" }} />
      <div className="grid-4 container" style={{ padding: "2.5rem 24px", justifyItems: "center" }}>
        {[["3+", "AI Tools Live"], ["12+", "Languages"], ["100%", "Free to start"], ["0ms", "Setup time"]].map(([n, l], i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div className="display" style={{ fontSize: "28px", fontWeight: "700", background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{n}</div>
            <div style={{ fontSize: "11px", color: T.text3, marginTop: "4px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }}>{l}</div>
          </div>
        ))}
      </div>
      <div className="container" style={{ padding: "4rem 24px" }}>
        <div style={{ fontSize: "11px", color: T.violet, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px", fontFamily: T.mono }}>Features</div>
        <h2 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "8px", letterSpacing: "-0.02em" }}>Everything a dev needs</h2>
        <p style={{ fontSize: "14px", color: T.text2, marginBottom: "2.5rem", lineHeight: "1.7" }}>Built by devs, for devs. Start with Review and Visualizer — more incoming.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "16px" }}>
          {features.map((f, i) => (
            <div key={i} onClick={() => f.live && f.page && setPage(f.page)} style={{ padding: "1.4rem", borderRadius: "16px", background: T.bgCard, border: `1px solid ${T.border}`, cursor: f.live && f.page ? "pointer" : "default", transition: "all 0.25s", animation: `fadeUp ${0.5 + i * 0.08}s ease both`, opacity: f.live ? 1 : 0.6 }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "linear-gradient(135deg,rgba(124,58,237,0.18),rgba(59,130,246,0.08))", border: "1px solid rgba(124,58,237,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "14px" }}>{f.icon}</div>
              <div style={{ display: "inline-block", fontSize: "10px", padding: "2px 9px", borderRadius: "20px", marginBottom: "10px", background: f.live ? "rgba(16,185,129,0.1)" : "rgba(124,58,237,0.08)", color: f.live ? "#34d399" : T.text2, border: `1px solid ${f.live ? "rgba(16,185,129,0.2)" : T.border}`, fontFamily: T.mono }}>{f.live ? "Live" : "Coming soon"}</div>
              <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "6px", color: T.text1 }}>{f.title}</h3>
              <p style={{ fontSize: "12px", color: T.text2, lineHeight: "1.7" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "5rem 20px 6rem", borderTop: `1px solid ${T.border}` }}>
        <h2 style={{ fontSize: "clamp(28px,5vw,42px)", fontWeight: "700", marginBottom: "12px", letterSpacing: "-0.02em" }}>Ready to <GradText>level up?</GradText></h2>
        <p style={{ color: T.text2, marginBottom: "2rem", fontSize: "15px" }}>Join thousands of developers shipping cleaner code.</p>
        <button onClick={() => setPage("signup")} style={{ padding: "14px 40px", borderRadius: "12px", fontSize: "15px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 40px rgba(99,60,255,0.5)" }}>Get Started Free</button>
      </div>
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: "1.5rem 24px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "rgba(255,255,255,0.2)", flexWrap: "wrap", gap: "8px" }}>
        <span className="display" style={{ fontWeight: "700", background: "linear-gradient(135deg,#8b5cf6,#3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>CODEPRISM</span>
        <span>Built by devs, for devs — 2026</span>
      </footer>
    </div>
  );
};

const MiniVisualizerPreview = () => {
  const [i, setI] = useState(0);
  const bars = [4, 7, 2, 6, 3];
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % bars.length), 700); return () => clearInterval(t); }, []);
  return (
    <div style={{ background: "rgba(12,10,28,0.85)", backdropFilter: "blur(14px)", borderRadius: "24px", padding: "28px", border: `1px solid ${T.border2}`, width: "100%", maxWidth: "380px", boxShadow: "0 30px 40px -20px rgba(0,0,0,0.6)" }}>
      <div style={{ fontSize: "11px", fontFamily: T.mono, color: T.violet, letterSpacing: "1px", marginBottom: "18px" }}>✦ LIVE VISUALIZER PREVIEW ✦</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "100px" }}>
        {bars.map((h, idx) => (
          <div key={idx} style={{ flex: 1, height: `${h * 12}px`, borderRadius: "6px 6px 2px 2px", background: idx === i ? T.grad : "rgba(124,58,237,0.25)", transition: "all 0.4s ease" }} />
        ))}
      </div>
      <div style={{ marginTop: "14px", fontSize: "12px", color: T.text3, fontFamily: T.mono }}>comparing index {i}...</div>
    </div>
  );
};

// =========================================================================
// AUTH PAGE — real calls to POST /auth/signup and /auth/login
// =========================================================================
const AuthPage = ({ type, setPage, onAuth }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLogin = type === "login";

  const handleSubmit = async () => {
    if (!form.email || !form.password || (!isLogin && !form.name)) { setError("Please fill in all fields"); return; }
    if (!isLogin && form.password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setLoading(true); setError("");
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

  const inputStyle = { width: "100%", padding: "13px 16px", borderRadius: "10px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "14px", display: "block", marginBottom: "14px" };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "90px 20px 40px", position: "relative", zIndex: 1 }}>
      <div style={{ width: "100%", maxWidth: "420px", animation: "fadeUp 0.6s ease both" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ margin: "0 auto 14px", width: "48px" }}><Logo size={48} radius={14} /></div>
          <h1 style={{ fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em", marginBottom: "6px" }}>{isLogin ? "Welcome back" : "Create account"}</h1>
          <p style={{ color: T.text2, fontSize: "14px" }}>{isLogin ? "Sign in to your CodePrism account" : "Start reviewing code with AI today"}</p>
        </div>
        <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "28px", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
          {!isLogin && (<><label style={{ fontSize: "12px", fontWeight: "700", color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: "6px" }}>FULL NAME</label><input style={inputStyle} placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></>)}
          <label style={{ fontSize: "12px", fontWeight: "700", color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: "6px" }}>EMAIL</label>
          <input style={inputStyle} type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <label style={{ fontSize: "12px", fontWeight: "700", color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: "6px" }}>PASSWORD</label>
          <input style={{ ...inputStyle, marginBottom: "22px" }} type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          {error && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "10px 14px", color: "#f87171", fontSize: "12px", marginBottom: "14px" }}>! {error}</div>}
          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", padding: "13px", borderRadius: "10px", fontSize: "15px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none", boxShadow: loading ? "none" : "0 0 24px rgba(99,60,255,0.4)", marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            {loading ? (<><span style={{ width: "14px", height: "14px", border: "2px solid #4c3d7a", borderTop: "2px solid #38bdf8", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />Processing...</>) : (isLogin ? "Sign in" : "Create account")}
          </button>
          <p style={{ fontSize: "12px", color: T.text3, textAlign: "center" }}>
            Reviewing and visualizing code doesn't require an account — sign up only if you want your history saved.
          </p>
        </div>
        <p style={{ textAlign: "center", marginTop: "22px", fontSize: "13px", color: T.text2 }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setPage(isLogin ? "signup" : "login")} style={{ color: T.violet, fontWeight: "600", cursor: "pointer" }}>{isLogin ? "Sign up" : "Log in"}</span>
        </p>
      </div>
    </div>
  );
};

const LoginToSaveBanner = ({ setPage }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", background: "rgba(124,58,237,0.08)", border: `1px solid ${T.border2}`, borderRadius: "10px", padding: "8px 14px", fontSize: "12px", color: T.text2 }}>
    <span>You're not logged in — this session won't be saved to your history.</span>
    <button onClick={() => setPage("login")} style={{ background: "transparent", border: `1px solid ${T.border2}`, color: T.violet, borderRadius: "6px", padding: "4px 12px", fontSize: "12px", fontWeight: "700", whiteSpace: "nowrap" }}>Log in</button>
  </div>
);

// =========================================================================
// REVIEW PAGE — POST /ai/get-review { prompt }. Backend logs History/CodeReview
// automatically when logged in, so no extra save call is needed here.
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
    setLoading(true); setReview(""); setError("");
    try {
      const data = await apiFetch("/ai/get-review", {
        method: "POST",
        body: JSON.stringify({ prompt: buildReviewPrompt(code, lang) }),
      });
      setReview(data.response || "No review returned.");
    } catch (err) {
      setError(err.message || "Review failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const renderReview = (text) => text.split("\n").map((line, i) => {
    if (line.startsWith("##")) return <div key={i} style={{ color: T.violet, fontWeight: "700", fontSize: "14px", marginTop: "18px", marginBottom: "7px", fontFamily: T.mono, borderBottom: `1px solid ${T.border}`, paddingBottom: "5px" }}>{line.replace(/##\s?/, "")}</div>;
    if (line.startsWith("- ")) return <div key={i} style={{ color: "#c4b5fd", fontSize: "12.5px", lineHeight: "1.75", display: "flex", gap: "8px", marginBottom: "2px" }}><span style={{ color: T.sky, flexShrink: 0 }}>›</span><span>{line.slice(2)}</span></div>;
    if (!line.trim()) return <div key={i} style={{ height: "6px" }} />;
    return <div key={i} style={{ color: T.text2, fontSize: "12.5px", lineHeight: "1.75" }}>{line}</div>;
  });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      {!user && <div style={{ padding: "10px 16px 0" }}><LoginToSaveBanner setPage={setPage} /></div>}
      <div style={{ height: "48px", background: "rgba(8,6,20,0.95)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0, flexWrap: "wrap", gap: "8px" }}>
        <div style={{ padding: "4px 12px", borderRadius: "6px 6px 0 0", background: T.bg, border: `1px solid ${T.border}`, fontSize: "11px", fontFamily: T.mono, color: T.sky }}>main.{EXT_MAP[lang] || lang}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: "rgba(20,15,45,0.9)", color: T.violet, border: `1px solid ${T.border}`, borderRadius: "6px", padding: "5px 10px", fontSize: "12px", fontFamily: T.mono }}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={handleReview} disabled={loading} style={{ padding: "7px 18px", borderRadius: "7px", fontSize: "12px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none", letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: "7px" }}>
            {loading ? (<><span style={{ width: "10px", height: "10px", border: `2px solid ${T.text3}`, borderTop: `2px solid ${T.sky}`, borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />REVIEWING...</>) : "REVIEW CODE"}
          </button>
        </div>
      </div>
      <div className="split-panel" style={{ flex: 1, overflow: "hidden" }}>
        <div className="panel-left" style={{ width: "50%", display: "flex", flexDirection: "column", borderRight: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", flex: 1, overflow: "auto", background: "rgba(5,4,15,0.97)" }}>
            <div style={{ width: "44px", minWidth: "44px", background: "rgba(10,8,25,0.8)", borderRight: `1px solid ${T.border}`, padding: "14px 0", textAlign: "right", userSelect: "none" }}>
              {Array.from({ length: lines }, (_, i) => <div key={i} style={{ color: T.text3, fontSize: "12px", fontFamily: T.mono, lineHeight: "1.6", paddingRight: "8px", height: "19.2px" }}>{i + 1}</div>)}
            </div>
            <textarea ref={ref} value={code} onChange={e => setCode(e.target.value)} onKeyDown={handleTab} spellCheck={false} style={{ flex: 1, background: "transparent", color: T.text1, border: "none", outline: "none", resize: "none", padding: "14px 16px", fontSize: "12.5px", fontFamily: T.mono, lineHeight: "1.6", caretColor: T.sky }} />
          </div>
          <div style={{ height: "24px", background: "rgba(8,6,20,0.95)", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: "14px", padding: "0 14px" }}>
            {[`Lines: ${lines}`, `Lang: ${lang}`, "UTF-8"].map((t, i) => <span key={i} style={{ fontSize: "11px", color: T.text3, fontFamily: T.mono }}>{t}</span>)}
          </div>
        </div>
        <div className="panel-right" style={{ width: "50%", display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: "20px", background: "rgba(5,4,15,0.97)" }}>
            {!review && !loading && !error && (<div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px", opacity: 0.4 }}><div style={{ fontSize: "32px", animation: "float 3s ease-in-out infinite", fontFamily: T.mono, color: T.violet }}>[ ]</div><div style={{ color: T.text3, fontSize: "12px", textAlign: "center", lineHeight: "1.8", fontFamily: T.mono }}>Paste code on the left<br />then click <strong style={{ color: T.sky }}>REVIEW CODE</strong></div></div>)}
            {loading && (<div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px" }}><div style={{ width: "34px", height: "34px", border: `2.5px solid rgba(20,15,45,0.9)`, borderTop: `2.5px solid ${T.sky}`, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /><div style={{ color: T.sky, fontSize: "11px", letterSpacing: "0.14em", fontFamily: T.mono }}>ANALYZING CODE...</div></div>)}
            {error && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "14px 16px", color: "#f87171", fontSize: "12.5px" }}>! {error}</div>}
            {review && !loading && <div>{renderReview(review)}</div>}
          </div>
          <div style={{ height: "24px", background: "rgba(8,6,20,0.95)", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: "7px", padding: "0 14px", justifyContent: "flex-end" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: review ? "#20d9a0" : loading ? "#f59e0b" : T.text3 }} />
            <span style={{ fontSize: "11px", color: T.text3, fontFamily: T.mono }}>{review ? "Review ready" : loading ? "Processing..." : "Awaiting review"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// VISUALIZER RENDER COMPONENTS — consume the shape returned by the real
// POST /api/visualize endpoint (Groq-generated JSON: result.type, result.data,
// result.steps). Schema is only fully specified by the backend prompt for
// "array" and "graph"; everything else falls back to GenericStepViz so a
// loosely-shaped AI response still renders something useful instead of a
// blank screen.
// =========================================================================
const GenericStepViz = ({ step }) => {
  if (!step) return null;
  const vars = step.variables && typeof step.variables === "object" ? Object.entries(step.variables) : [];
  return (
    <div style={{ width: "100%" }}>
      {step.description && <div style={{ color: T.text1, fontSize: "13px", marginBottom: "12px", lineHeight: "1.6" }}>{step.description}</div>}
      {step.output && <div style={{ fontFamily: T.mono, fontSize: "12px", color: T.sky, background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.2)", borderRadius: "8px", padding: "8px 12px", marginBottom: "12px" }}>→ {String(step.output)}</div>}
      {vars.length > 0 && (
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {vars.map(([k, v]) => (
            <div key={k} style={{ fontFamily: T.mono, fontSize: "11px", color: T.text2, background: "rgba(124,58,237,0.08)", border: `1px solid ${T.border}`, borderRadius: "6px", padding: "4px 10px" }}>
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
  const color = (idx) => hi.includes(idx) ? (step.swapped ? T.danger : T.warn) : T.violet;
  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", justifyContent: "center", padding: "10px" }}>
        {arr.map((v, idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "17px", background: `${color(idx)}22`, border: `2px solid ${color(idx)}`, color: T.text1, transition: "all 0.35s ease" }}>{v}</div>
            <span style={{ fontFamily: T.mono, fontSize: "10px", color: T.text3 }}>{idx}</span>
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
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column-reverse", gap: "6px", minHeight: "60px" }}>
        {stack.length === 0 && <div style={{ width: "76px", height: "50px", borderRadius: "8px", border: `2px dashed ${T.border2}` }} />}
        {stack.map((v, idx) => {
          const isTop = idx === stack.length - 1;
          return (
            <div key={idx} style={{ width: "76px", height: "46px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "16px", background: isTop ? "rgba(56,189,248,0.15)" : "rgba(124,58,237,0.12)", border: `2px solid ${isTop ? T.sky : T.border2}`, color: T.text1 }}>{v}</div>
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
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "10px", color: T.text3, fontFamily: T.mono }}>front</span>
        {queue.length === 0 && <div style={{ width: "56px", height: "56px", borderRadius: "8px", border: `2px dashed ${T.border2}` }} />}
        {queue.map((v, idx) => (
          <div key={idx} style={{ width: "56px", height: "56px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "16px", background: idx === 0 ? "rgba(56,189,248,0.15)" : "rgba(124,58,237,0.12)", border: `2px solid ${idx === 0 ? T.sky : T.border2}`, color: T.text1 }}>{v}</div>
        ))}
        <span style={{ fontSize: "10px", color: T.text3, fontFamily: T.mono }}>rear</span>
      </div>
      <GenericStepViz step={step} />
    </div>
  );
};

// Graph (and tree, when it shares the nodes/edges shape) — uses the x/y
// coordinates the AI itself returned, rather than re-deriving a layout.
const GraphVizBE = ({ data, step }) => {
  const nodes = data?.nodes || [];
  const edges = data?.edges || [];
  const nodeById = Object.fromEntries(nodes.map(n => [n.id, n]));
  const visited = step?.visitedNodes || [];
  const currentEdge = step?.currentEdge;

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center", width: "100%" }}>
      <svg viewBox="0 0 600 300" style={{ width: "100%", maxWidth: "420px", height: "220px", flexShrink: 0 }}>
        {edges.map((e, i) => {
          const a = nodeById[e.from], b = nodeById[e.to];
          if (!a || !b) return null;
          const isActive = currentEdge && ((currentEdge.from === e.from && currentEdge.to === e.to) || (currentEdge.from === e.to && currentEdge.to === e.from));
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isActive ? T.sky : T.border2} strokeWidth={isActive ? 3 : 2} style={{ transition: "all 0.3s ease" }} />;
        })}
        {nodes.map(n => {
          const isVisited = visited.includes(n.id);
          const isCurrent = currentEdge && currentEdge.to === n.id;
          const fill = isCurrent ? T.sky : isVisited ? T.success : T.violet;
          return (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="18" fill={fill} opacity={isVisited || isCurrent ? 1 : 0.6} style={{ transition: "all 0.35s ease" }} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="12" fontFamily={T.mono} fill="#05050f" fontWeight="700">{n.label ?? n.id}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ flex: 1, minWidth: "160px" }}>
        {step?.queue && <div style={{ fontFamily: T.mono, fontSize: "12px", color: T.text2, marginBottom: "10px" }}><span style={{ color: T.text3 }}>queue: </span>[{step.queue.join(", ")}]</div>}
        <GenericStepViz step={step} />
      </div>
    </div>
  );
};

const VisualizerPage = ({ user, setPage }) => {
  const [code, setCode] = useState(`// Bubble Sort — try editing the array!\nfunction bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n - 1; i++) {\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j+1]) {\n        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}\n\nconst array = [5, 3, 8, 1, 9, 2];\nbubbleSort(array);`);
  const [lang, setLang] = useState("javascript");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { type, language, title, description, data, steps }
  const [error, setError] = useState("");
  const [curStep, setCurStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playRef = useRef(null);

  const handleVisualize = async () => {
    if (!code.trim()) return;
    setLoading(true); setResult(null); setPlaying(false); setError("");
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
              title: `Visualization — ${data.type}`,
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
        setCurStep(s => {
          if (s >= result.steps.length - 1) { setPlaying(false); return s; }
          return s + 1;
        });
      }, 900);
    }
    return () => clearInterval(playRef.current);
  }, [playing, result]);

  const steps = result?.steps || [];
  const step = steps[curStep];
  const hasNodes = !!(result?.data?.nodes && result?.data?.edges);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      {!user && <div style={{ padding: "10px 16px 0" }}><LoginToSaveBanner setPage={setPage} /></div>}
      <div style={{ height: "52px", background: "rgba(8,6,20,0.98)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexWrap: "wrap", gap: "8px" }}>
        <span style={{ fontSize: "11px", color: T.text2, fontWeight: "500" }}>Code Visualizer — AI detects array / stack / queue / linked list / tree / graph / class / loop</span>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: "rgba(20,15,45,0.9)", color: T.violet, border: `1px solid ${T.border}`, borderRadius: "6px", padding: "5px 10px", fontSize: "12px", fontFamily: T.mono }}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={handleVisualize} disabled={loading} style={{ padding: "8px 20px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none" }}>{loading ? "ANALYZING..." : "VISUALIZE"}</button>
        </div>
      </div>
      <div className="split-panel" style={{ flex: 1, overflow: "hidden" }}>
        <div className="panel-left" style={{ width: "45%", borderRight: `1px solid ${T.border}`, background: "rgba(5,4,15,0.97)", padding: "20px" }}>
          <textarea value={code} onChange={e => setCode(e.target.value)} spellCheck={false} style={{ width: "100%", height: "100%", background: "transparent", color: T.text1, border: "none", outline: "none", fontFamily: T.mono, fontSize: "12px", resize: "none" }} />
        </div>
        <div className="panel-right" style={{ width: "55%", padding: "20px", background: "rgba(4,3,12,0.99)", overflow: "auto" }}>
          {loading && <div style={{ textAlign: "center", padding: "40px" }}><div style={{ width: "34px", height: "34px", border: `2.5px solid ${T.border}`, borderTop: `2.5px solid ${T.violet}`, borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} /><p style={{ marginTop: "16px", color: T.text3 }}>Asking the AI to trace this code...</p></div>}
          {error && !loading && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "14px 16px", color: "#f87171", fontSize: "12.5px" }}>! {error}</div>}
          {result && !loading && (
            <div>
              <h3 style={{ color: T.violet, marginBottom: "6px", fontWeight: "700", textTransform: "capitalize" }}>{result.title || result.type}</h3>
              {result.description && <p style={{ color: T.text3, fontSize: "12px", marginBottom: "16px" }}>{result.description}</p>}
              <div style={{ background: T.bgCard, borderRadius: "12px", padding: "18px", marginBottom: "16px", border: `1px solid ${T.border2}`, minHeight: "220px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {!step && <div style={{ color: T.text3, fontSize: "12px" }}>No steps returned for this code.</div>}
                {step && result.type === "array" && <ArrayVizBE step={step} />}
                {step && result.type === "stack" && <StackVizBE step={step} />}
                {step && result.type === "queue" && <QueueVizBE step={step} />}
                {step && hasNodes && (result.type === "graph" || result.type === "tree") && <GraphVizBE data={result.data} step={step} />}
                {step && !["array", "stack", "queue"].includes(result.type) && !hasNodes && <GenericStepViz step={step} />}
              </div>
              {steps.length > 0 && (
                <div style={{ display: "flex", gap: "8px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
                  <button onClick={() => { setPlaying(false); setCurStep(Math.max(0, curStep - 1)); }} disabled={curStep === 0} style={{ padding: "6px 14px", borderRadius: "6px", background: "rgba(124,58,237,0.2)", border: `1px solid ${T.border}`, color: curStep === 0 ? T.text3 : T.text1, cursor: curStep === 0 ? "not-allowed" : "pointer", fontWeight: "600" }}>Prev</button>
                  <button onClick={() => setPlaying(p => !p)} style={{ padding: "6px 18px", borderRadius: "6px", background: T.grad, border: "none", color: "#fff", fontWeight: "700" }}>{playing ? "Pause" : "Play"}</button>
                  <span style={{ padding: "6px 14px", color: T.text2, fontFamily: T.mono, fontSize: "12px" }}>{curStep + 1} / {steps.length}</span>
                  <button onClick={() => { setPlaying(false); setCurStep(Math.min(steps.length - 1, curStep + 1)); }} disabled={curStep === steps.length - 1} style={{ padding: "6px 14px", borderRadius: "6px", background: "rgba(124,58,237,0.2)", border: `1px solid ${T.border}`, color: curStep === steps.length - 1 ? T.text3 : T.text1, cursor: curStep === steps.length - 1 ? "not-allowed" : "pointer", fontWeight: "600" }}>Next</button>
                </div>
              )}
            </div>
          )}
          {!result && !loading && !error && <div style={{ textAlign: "center", padding: "40px", color: T.text3, fontSize: "13px", lineHeight: "1.8" }}>Paste array, stack, queue, linked list, tree, or graph code on the left, pick a language, then click <strong style={{ color: T.sky }}>VISUALIZE</strong>.<br />The AI traces the code and returns real step-by-step state.</div>}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// DASHBOARD PAGE — pulls from GET /history and GET /history/stats.
// =========================================================================
const LANG_COLORS = { javascript: T.warn, python: T.sky, typescript: T.blue, java: T.danger, html: "#e34c26", css: T.violet, cpp: "#00599c", sql: T.success, bash: T.text2, json: "#f5f5f5" };

function useDashboardData(user) {
  const [raw, setRaw] = useState({ loading: true, activity: [], stats: [], error: "" });

  useEffect(() => {
    if (!user) { setRaw({ loading: false, activity: [], stats: [], error: "" }); return; }
    let cancelled = false;
    (async () => {
      setRaw(s => ({ ...s, loading: true, error: "" }));
      try {
        const [historyRes, statsRes] = await Promise.all([
          apiFetch("/history?limit=50"),
          apiFetch("/history/stats"),
        ]);
        if (cancelled) return;
        setRaw({ loading: false, activity: historyRes.activities || [], stats: statsRes.stats || [], error: "" });
      } catch (err) {
        if (!cancelled) setRaw({ loading: false, activity: [], stats: [], error: err.message });
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]);

  return useMemo(() => {
    const { activity, stats, loading, error } = raw;
    const reviews = activity.filter(a => a.type === "review");
    const visualizations = activity.filter(a => a.type === "visualize");
    const reviewCountTotal = stats.find(s => s._id === "review")?.count ?? reviews.length;
    const vizCountTotal = stats.find(s => s._id === "visualize")?.count ?? visualizations.length;

    const days = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      days.push(d);
    }
    const counts = days.map(day => {
      const next = new Date(day); next.setDate(next.getDate() + 1);
      return activity.filter(a => { const t = new Date(a.createdAt); return t >= day && t < next; }).length;
    });

    let streak = 0;
    for (let i = counts.length - 1; i >= 0; i--) {
      if (counts[i] > 0) streak++; else break;
    }

    const langCounts = {};
    reviews.forEach(r => { if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
    const languages = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
    const totalLangCount = languages.reduce((s, [, c]) => s + c, 0) || 1;

    const totalLines = reviews.reduce((sum, r) => sum + (r.code ? r.code.split("\n").length : 0), 0);

    const badges = [
      { id: "first-review", label: "First review", desc: "Ran your first code review", achieved: reviewCountTotal >= 1 },
      { id: "getting-serious", label: "Getting serious", desc: "10+ reviews logged", achieved: reviewCountTotal >= 10 },
      { id: "polyglot", label: "Polyglot", desc: "Reviewed 3+ languages", achieved: languages.length >= 3 },
      { id: "visual-thinker", label: "Visual thinker", desc: "Ran your first visualization", achieved: vizCountTotal >= 1 },
      { id: "on-a-roll", label: "On a roll", desc: "3-day activity streak", achieved: streak >= 3 },
    ];

    return { loading, error, reviews, visualizations, activity, days, counts, streak, languages, totalLangCount, totalLines, badges, reviewCountTotal, vizCountTotal };
  }, [raw]);
}

const StatPill = ({ label, value, color }) => (
  <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "14px", padding: "16px 18px", flex: "1 1 140px", minWidth: "140px" }}>
    <div className="display" style={{ fontSize: "24px", fontWeight: "800", color }}>{value}</div>
    <div style={{ fontSize: "11px", color: T.text2, marginTop: "4px", fontWeight: "600", letterSpacing: "0.03em", textTransform: "uppercase" }}>{label}</div>
  </div>
);

const ActivityChart = ({ days, counts }) => {
  const max = Math.max(...counts, 1);
  const w = 560, h = 140, pad = 8;
  const stepX = (w - pad * 2) / (counts.length - 1);
  const points = counts.map((c, i) => {
    const x = pad + i * stepX;
    const y = h - pad - (c / max) * (h - pad * 2);
    return [x, y];
  });
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1][0]},${h - pad} L${points[0][0]},${h - pad} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "140px", overflow: "visible" }}>
        <defs>
          <linearGradient id="dashAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={T.violet} stopOpacity="0.35" />
            <stop offset="100%" stopColor={T.violet} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#dashAreaFill)" />
        <path d={linePath} fill="none" stroke={T.violet} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map(([x, y], i) => counts[i] > 0 && <circle key={i} cx={x} cy={y} r="3" fill={T.sky} />)}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}>
        {days.map((d, i) => (i % 3 === 0 || i === days.length - 1) ? (
          <span key={i} style={{ fontSize: "10px", color: T.text3, fontFamily: T.mono }}>{d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
        ) : <span key={i} />)}
      </div>
    </div>
  );
};

const LanguageDonut = ({ languages, totalLangCount }) => {
  const size = 130, r = 46, cx = size / 2, cy = size / 2, circumference = 2 * Math.PI * r;
  let offset = 0;
  const colorList = [T.violet, T.sky, T.warn, T.success, T.danger, T.blue];

  if (!languages.length) {
    return <div style={{ fontSize: "12px", color: T.text3, padding: "20px 0", textAlign: "center" }}>No reviews yet — language breakdown will show up here.</div>;
  }

  return (
    <div style={{ display: "flex", gap: "22px", alignItems: "center", flexWrap: "wrap" }}>
      <svg viewBox={`0 0 ${size} ${size}`} style={{ width: "130px", height: "130px", flexShrink: 0 }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(124,58,237,0.1)" strokeWidth="16" />
        {languages.map(([lang, count], i) => {
          const frac = count / totalLangCount;
          const dash = frac * circumference;
          const circle = (
            <circle key={lang} cx={cx} cy={cy} r={r} fill="none" stroke={LANG_COLORS[lang] || colorList[i % colorList.length]}
              strokeWidth="16" strokeDasharray={`${dash} ${circumference - dash}`} strokeDashoffset={-offset}
              transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="butt" />
          );
          offset += dash;
          return circle;
        })}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {languages.map(([lang, count], i) => (
          <div key={lang} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px" }}>
            <span style={{ width: "9px", height: "9px", borderRadius: "3px", background: LANG_COLORS[lang] || colorList[i % colorList.length], flexShrink: 0 }} />
            <span style={{ color: T.text1, fontWeight: "600", textTransform: "capitalize" }}>{lang}</span>
            <span style={{ color: T.text3, fontFamily: T.mono }}>{Math.round((count / totalLangCount) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const RecentActivityList = ({ activity }) => {
  if (!activity.length) {
    return <div style={{ fontSize: "12px", color: T.text3, padding: "24px 0", textAlign: "center" }}>No activity yet — review or visualize some code to see it here.</div>;
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {activity.slice(0, 6).map(a => (
        <div key={a._id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", background: "rgba(255,255,255,0.02)", borderRadius: "10px", border: `1px solid ${T.border}` }}>
          <div style={{ width: "30px", height: "30px", borderRadius: "8px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", fontFamily: T.mono, background: a.type === "review" ? "rgba(56,189,248,0.12)" : "rgba(168,85,247,0.14)", color: a.type === "review" ? T.sky : T.violet, border: `1px solid ${a.type === "review" ? "rgba(56,189,248,0.3)" : T.border2}` }}>
            {a.type === "review" ? "RV" : "VZ"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "13px", fontWeight: "600", color: T.text1 }}>{a.title}</div>
            <div style={{ fontSize: "11px", color: T.text3 }}>{new Date(a.createdAt).toLocaleString()}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

const BadgeGrid = ({ badges }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "10px" }}>
    {badges.map(b => (
      <div key={b.id} style={{ padding: "12px 14px", borderRadius: "12px", background: b.achieved ? "rgba(124,58,237,0.1)" : "rgba(255,255,255,0.02)", border: `1px solid ${b.achieved ? T.border2 : T.border}`, opacity: b.achieved ? 1 : 0.45 }}>
        <div style={{ fontSize: "12.5px", fontWeight: "700", color: b.achieved ? T.text1 : T.text2 }}>{b.label}</div>
        <div style={{ fontSize: "11px", color: T.text3, marginTop: "3px", lineHeight: "1.5" }}>{b.desc}</div>
      </div>
    ))}
  </div>
);

const DashboardPage = ({ user, setPage }) => {
  const { loading, error, reviews, visualizations, activity, days, counts, streak, languages, totalLangCount, totalLines, badges, reviewCountTotal, vizCountTotal } = useDashboardData(user);

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "60px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", maxWidth: "360px", padding: "20px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "8px", color: T.text1 }}>Log in to see your dashboard</h2>
          <p style={{ fontSize: "13px", color: T.text2, marginBottom: "20px" }}>Your dashboard tracks reviews and visualizations tied to your account.</p>
          <button onClick={() => setPage("login")} style={{ padding: "10px 24px", borderRadius: "10px", fontWeight: "700", background: T.grad, color: "#fff", border: "none" }}>Log in</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap", marginBottom: "28px", animation: "fadeUp 0.6s ease both" }}>
          <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", fontWeight: "700", color: "#fff", flexShrink: 0 }}>
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <h1 style={{ fontSize: "24px", fontWeight: "700", color: T.text1, letterSpacing: "-0.01em" }}>{user.name}</h1>
            <p style={{ fontSize: "13px", color: T.text2 }}>{user.email}</p>
          </div>
        </div>

        {loading && <div style={{ color: T.text3, fontSize: "13px", padding: "20px 0" }}>Loading your activity...</div>}
        {error && !loading && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "14px 16px", color: "#f87171", fontSize: "12.5px", marginBottom: "20px" }}>! {error}</div>}

        {!loading && (
          <>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
              <StatPill label="Total reviews" value={reviewCountTotal} color={T.violet} />
              <StatPill label="Visualizations" value={vizCountTotal} color={T.sky} />
              <StatPill label="Lines reviewed" value={totalLines} color={T.success} />
              <StatPill label="Day streak" value={streak} color={T.warn} />
            </div>

            <div className="dash-grid" style={{ marginBottom: "16px", animation: "fadeUp 0.6s ease both 0.2s" }}>
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "18px", padding: "22px", minWidth: 0 }}>
                <h3 style={{ fontSize: "14px", fontWeight: "700", color: T.text1, marginBottom: "18px" }}>Activity — last 14 days</h3>
                <ActivityChart days={days} counts={counts} />
              </div>
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "18px", padding: "22px", minWidth: 0 }}>
                <h3 style={{ fontSize: "14px", fontWeight: "700", color: T.text1, marginBottom: "16px" }}>Recent activity</h3>
                <RecentActivityList activity={activity} />
              </div>
            </div>

            <div className="dash-grid-rev" style={{ animation: "fadeUp 0.6s ease both 0.3s" }}>
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "18px", padding: "22px", minWidth: 0 }}>
                <h3 style={{ fontSize: "14px", fontWeight: "700", color: T.text1, marginBottom: "16px" }}>Top languages</h3>
                <LanguageDonut languages={languages} totalLangCount={totalLangCount} />
              </div>
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "18px", padding: "22px", minWidth: 0 }}>
                <h3 style={{ fontSize: "14px", fontWeight: "700", color: T.text1, marginBottom: "16px" }}>Badges</h3>
                <BadgeGrid badges={badges} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// =========================================================================
// PROFILE PAGE — GET/PUT /profile. NOTE: profile.controller.js wasn't
// available when this was wired, so response field names are read
// defensively (data.user || data.profile || ...). If fields don't populate,
// share that controller and this can be tightened.
// =========================================================================
const ProfilePage = ({ user, onAuth }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || "", bio: user?.bio || "" });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true); setError("");
      try {
        const data = await apiFetch("/profile/history?limit=50");
        if (!cancelled) setReviews(data.reviews || data.history || data.activities || []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]);

  const handleUpdate = async () => {
    setError(""); setSuccess("");
    try {
      const data = await apiFetch("/profile/update", { method: "PUT", body: JSON.stringify({ name: formData.name, bio: formData.bio }) });
      const updatedUser = { ...user, ...formData, ...(data.user || data.profile || {}) };
      localStorage.setItem("cp_current_user", JSON.stringify(updatedUser));
      onAuth(updatedUser);
      setSuccess("Profile updated successfully");
      setTimeout(() => setSuccess(""), 3000);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await apiFetch(`/profile/review/${id}`, { method: "DELETE" });
      setReviews(rs => rs.filter(r => r._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const totalLines = reviews.reduce((sum, r) => sum + (r.code ? r.code.split("\n").length : 0), 0);
  const langCount = new Set(reviews.map(r => r.language).filter(Boolean)).size;

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "8px", letterSpacing: "-0.02em" }}><GradText>Profile</GradText></h1>
          <p style={{ color: T.text2 }}>Manage your account and view your coding journey</p>
        </div>
        {error && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "12px 16px", color: "#f87171", fontSize: "12.5px", marginBottom: "20px" }}>! {error}</div>}
        <div className="grid-4" style={{ marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.violet }}>{reviews.length}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Total Reviews</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.sky }}>{totalLines}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Lines Reviewed</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.success }}>A-</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Avg Quality</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.warn }}>{langCount}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Languages</div></div>
        </div>
        <div className="grid-2" style={{ gridTemplateColumns: "1fr 2fr" }}>
          <div style={{ animation: "fadeUp 0.6s ease both 0.2s" }}>
            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px" }}>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <div style={{ width: "90px", height: "90px", margin: "0 auto 16px", borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: "bold" }}>{user?.name?.charAt(0) || "U"}</div>
                {!editing ? (
                  <>
                    <h2 style={{ fontSize: "20px", fontWeight: "700", color: T.text1 }}>{user?.name}</h2>
                    <p style={{ color: T.text2, fontSize: "13px", marginTop: "4px" }}>{user?.email}</p>
                    {user?.bio && <p style={{ color: T.text2, fontSize: "13px", marginTop: "16px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "10px" }}>{user.bio}</p>}
                    <button onClick={() => setEditing(true)} style={{ marginTop: "20px", padding: "8px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: "rgba(124,58,237,0.2)", color: T.violet, border: `1px solid ${T.border2}` }}>Edit Profile</button>
                  </>
                ) : (
                  <div style={{ textAlign: "left" }}>
                    <div style={{ marginBottom: "16px" }}><label style={{ fontSize: "12px", color: T.text2, marginBottom: "4px", display: "block", fontWeight: "600" }}>Name</label><input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ width: "100%", padding: "10px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "14px" }} /></div>
                    <div style={{ marginBottom: "16px" }}><label style={{ fontSize: "12px", color: T.text2, marginBottom: "4px", display: "block", fontWeight: "600" }}>Bio</label><textarea value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} rows="4" style={{ width: "100%", padding: "10px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, resize: "vertical", fontSize: "14px" }} placeholder="Tell us about yourself..." /></div>
                    {success && <div style={{ color: T.success, fontSize: "12px", marginBottom: "12px" }}>{success}</div>}
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={handleUpdate} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: T.grad, color: "#fff", border: "none", fontWeight: "600" }}>Save Changes</button>
                      <button onClick={() => setEditing(false)} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: "transparent", border: `1px solid ${T.border}`, color: T.text2 }}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div style={{ animation: "fadeUp 0.6s ease both 0.3s" }}>
            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px" }}>
              <h3 style={{ fontSize: "17px", fontWeight: "700", marginBottom: "20px", color: T.text1 }}>Recent Reviews</h3>
              {loading ? <p style={{ color: T.text3, textAlign: "center", padding: "40px" }}>Loading...</p> : reviews.length === 0 ? <p style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No reviews yet. Start reviewing code!</p> : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {reviews.slice(0, 5).map((review) => (
                    <div key={review._id} style={{ padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: `1px solid ${T.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px", flexWrap: "wrap", gap: "6px" }}>
                        <div><span style={{ fontSize: "11px", color: T.sky, background: "rgba(56,189,248,0.1)", padding: "3px 10px", borderRadius: "4px", fontFamily: T.mono }}>{review.language}</span><span style={{ fontSize: "11px", color: T.text3, marginLeft: "8px" }}>{new Date(review.createdAt).toLocaleDateString()}</span></div>
                        <button onClick={() => handleDeleteReview(review._id)} style={{ background: "transparent", border: "none", color: T.danger, fontSize: "11px", cursor: "pointer" }}>Delete</button>
                      </div>
                      <div style={{ fontSize: "12px", color: T.text2, marginBottom: "8px", lineHeight: "1.6", maxHeight: "60px", overflow: "hidden" }}>{review.code?.substring(0, 150)}...</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// HISTORY PAGE — GET /history with server-side type filter + search, plus
// DELETE /history/:id.
// =========================================================================
const HistoryPage = ({ user }) => {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    let cancelled = false;
    (async () => {
      setLoading(true); setError("");
      try {
        const params = new URLSearchParams();
        if (filter !== "all") params.set("type", filter);
        if (searchTerm) params.set("search", searchTerm);
        params.set("limit", "50");
        const data = await apiFetch(`/history?${params.toString()}`);
        if (!cancelled) setActivities(data.activities || []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id, filter, searchTerm]);

  const handleDelete = async (id) => {
    try {
      await apiFetch(`/history/${id}`, { method: "DELETE" });
      setActivities(a => a.filter(x => x._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const getTypeColor = (type) => ({ review: T.sky, visualize: T.violet }[type] || T.text2);

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "8px", letterSpacing: "-0.02em" }}><GradText>Activity History</GradText></h1>
          <p style={{ color: T.text2 }}>Track all your code reviews and visualizations</p>
        </div>
        <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap", animation: "fadeUp 0.6s ease both 0.2s" }}>
          <button onClick={() => setFilter("all")} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === "all" ? T.grad : "rgba(124,58,237,0.1)", color: filter === "all" ? "#fff" : T.text2, border: `1px solid ${filter === "all" ? T.border2 : T.border}` }}>All</button>
          <button onClick={() => setFilter("review")} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === "review" ? T.grad : "rgba(124,58,237,0.1)", color: filter === "review" ? "#fff" : T.text2, border: `1px solid ${filter === "review" ? T.border2 : T.border}` }}>Reviews</button>
          <button onClick={() => setFilter("visualize")} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === "visualize" ? T.grad : "rgba(124,58,237,0.1)", color: filter === "visualize" ? "#fff" : T.text2, border: `1px solid ${filter === "visualize" ? T.border2 : T.border}` }}>Visualizations</button>
          <div style={{ flex: 1 }} />
          <input type="text" placeholder="Search history..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ padding: "8px 16px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "13px", width: "220px", maxWidth: "100%" }} />
        </div>
        {error && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "12px 16px", color: "#f87171", fontSize: "12.5px", marginBottom: "20px" }}>! {error}</div>}
        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: T.text3, fontSize: "13px" }}>Loading...</div>
        ) : activities.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", background: T.bgCard, borderRadius: "16px", border: `1px solid ${T.border}` }}><div style={{ color: T.text3, fontSize: "14px", fontFamily: T.mono }}>No activity yet. Start reviewing or visualizing code!</div></div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {activities.map((activity) => (
              <div key={activity._id} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: `linear-gradient(135deg,${getTypeColor(activity.type)}22,${getTypeColor(activity.type)}11)`, border: `1px solid ${getTypeColor(activity.type)}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontFamily: T.mono, color: getTypeColor(activity.type), fontWeight: "700" }}>{activity.type?.substring(0, 2).toUpperCase()}</div>
                    <div><div style={{ fontWeight: "600", color: T.text1 }}>{activity.title}</div><div style={{ fontSize: "11px", color: T.text3, marginTop: "4px" }}>{new Date(activity.createdAt).toLocaleString()}</div></div>
                  </div>
                  <button onClick={() => handleDelete(activity._id)} style={{ background: "transparent", border: "none", color: T.danger, fontSize: "11px", cursor: "pointer" }}>Delete</button>
                </div>
                {activity.description && <div style={{ fontSize: "13px", color: T.text2, marginBottom: "8px" }}>{activity.description}</div>}
                {activity.language && <div style={{ display: "inline-block", fontSize: "10px", background: "rgba(124,58,237,0.1)", padding: "2px 8px", borderRadius: "4px", color: T.violet, fontFamily: T.mono }}>{activity.language}</div>}
              </div>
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
  const [page, setPage] = useState(() => { const saved = sessionStorage.getItem("currentPage"); return (saved && PERSISTENT_PAGES.includes(saved)) ? saved : "home"; });
  const [user, setUser] = useState(() => {
    if (!getToken()) return null;
    try { return JSON.parse(localStorage.getItem("cp_current_user")); } catch { return null; }
  });

  const setPageAndPersist = (newPage) => { setPage(newPage); sessionStorage.setItem("currentPage", newPage); };
  const onAuth = (u) => setUser(u);
  const onLogout = () => {
    localStorage.removeItem("cp_current_user");
    localStorage.removeItem("cp_token");
    sessionStorage.removeItem("currentPage");
    setUser(null);
    setPage("home");
  };

  return (<>
    <GlobalStyles />
    <MeshBg />
    <Navbar page={page} setPage={setPageAndPersist} user={user} onLogout={onLogout} />
    {page === "home" && <HomePage setPage={setPageAndPersist} />}
    {page === "login" && <AuthPage type="login" setPage={setPageAndPersist} onAuth={onAuth} />}
    {page === "signup" && <AuthPage type="signup" setPage={setPageAndPersist} onAuth={onAuth} />}
    {page === "review" && <ReviewPage user={user} setPage={setPageAndPersist} />}
    {page === "visualize" && <VisualizerPage user={user} setPage={setPageAndPersist} />}
    {page === "dashboard" && <DashboardPage user={user} setPage={setPageAndPersist} />}
    {page === "profile" && user && <ProfilePage user={user} onAuth={onAuth} />}
    {page === "history" && user && <HistoryPage user={user} />}
  </>);
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
export default App;

/*
=============================================================================
NOTES
=============================================================================
1) API_BASE at the top of this file points to http://localhost:3000 — change
   it if your backend runs elsewhere. CORS on the backend is currently locked
   to http://localhost:5173, so make sure your Vite dev server runs there
   (or update the `cors({ origin: ... })` call in app.js to match).

2) AUTH — real JWT flow now. Token stored in localStorage as "cp_token",
   attached as `Authorization: Bearer <token>` on every request via apiFetch().
   User object stored as "cp_current_user". Logging out clears both.

3) REVIEW — POST /ai/get-review takes { prompt }, not { code, language }.
   The frontend builds a prompt that explicitly names the language so your
   backend's getFileExtension() keyword-matching still classifies it
   correctly. The backend already logs to History (and CodeReview) when a
   user is logged in, so the frontend does not make a separate save call.

4) VISUALIZE — POST /api/visualize takes { code, language } and calls Groq
   live (no fallback/mock). This endpoint does NOT auto-log to History, so
   the frontend explicitly calls POST /history/save after a successful
   visualization, only when logged in. The AI's JSON schema is only fully
   specified in your backend prompt for "array" and "graph" — dedicated
   renderers exist for array/stack/queue/graph, everything else falls back
   to a generic description/output/variables view (GenericStepViz) so an
   unexpected shape still renders instead of crashing.

5) PROFILE — GET /profile/history and PUT /profile/update are wired
   defensively since profile.controller.js wasn't available while writing
   this. If fields don't show up correctly, share that controller and the
   response-shape guesses here can be tightened.

6) DASHBOARD / HISTORY — both now read live from GET /history and
   GET /history/stats instead of localStorage. History page also supports
   server-side filtering (?type=) and search (?search=), plus delete.
=============================================================================
*/