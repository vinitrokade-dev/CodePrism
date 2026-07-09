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

const mockUser = { id: "1", name: "Alex Developer", email: "alex@example.com", bio: "Full-stack developer passionate about clean code", joinedDate: "2024-01-15" };

const mockReviewsMap = {
  javascript: `## Code Review Summary
- **Bugs**: No critical bugs found
- **Improvements**: Consider adding input validation
- **Best Practices**: Good use of const/let, but could benefit from JSDoc comments
- **Performance**: Code is efficient for its purpose
- **Readability**: Well-structured and easy to follow`,
  python: `## Code Review Summary
- **Bugs**: Handle edge cases (empty inputs)
- **Improvements**: Use type hints for better clarity
- **Best Practices**: Follow PEP 8 naming conventions
- **Performance**: Good, consider using list comprehensions
- **Readability**: Clean and readable`,
  default: `## Code Review Summary
- **Overall Assessment**: Good structure and logic
- **Suggestions**: Add more comments for complex sections
- **Potential Issues**: Consider error handling
- **Style**: Consistent formatting throughout`
};

// =========================================================================
// MOCK AUTH (localStorage-backed "users table" so signup/login are consistent
// without a real backend — swap this out for real API calls, see notes at
// the bottom of this file)
// =========================================================================
const AuthStore = {
  getUsers() { try { return JSON.parse(localStorage.getItem("cp_users") || "[]"); } catch { return []; } },
  saveUsers(u) { localStorage.setItem("cp_users", JSON.stringify(u)); },
  signup(name, email, password) {
    const users = this.getUsers();
    if (users.some(u => u.email === email)) return { error: "An account with this email already exists." };
    const user = { id: String(Date.now()), name, email, password, bio: "", joinedDate: new Date().toISOString() };
    users.push(user);
    this.saveUsers(users);
    return { user };
  },
  login(email, password) {
    const users = this.getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { error: "Invalid email or password." };
    return { user: found };
  },
  update(updatedUser) {
    const users = this.getUsers().map(u => u.id === updatedUser.id ? { ...u, ...updatedUser } : u);
    this.saveUsers(users);
  }
};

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
// HOME PAGE (quote removed, responsive grid)
// =========================================================================
const HomePage = ({ setPage }) => {
  const features = [
    { icon: "", title: "AI Code Review", desc: "Instant review — bugs, best practices, performance across 18+ languages.", page: "review", live: true },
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

// small ambient looping preview of the visualizer on the homepage, replacing the old quote card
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
// AUTH PAGE (real localStorage user registry)
// =========================================================================
const AuthPage = ({ type, setPage, onAuth }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLogin = type === "login";

  const handleSubmit = async () => {
    if (!form.email || !form.password || (!isLogin && !form.name)) { setError("Please fill in all fields"); return; }
    setLoading(true); setError("");
    setTimeout(() => {
      const result = isLogin ? AuthStore.login(form.email, form.password) : AuthStore.signup(form.name, form.email, form.password);
      if (result.error) { setError(result.error); setLoading(false); return; }
      localStorage.setItem("cp_current_user", JSON.stringify(result.user));
      onAuth(result.user);
      setPage("home");
      setLoading(false);
    }, 500);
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
// REVIEW PAGE (history only saved when logged in)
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
    setTimeout(() => {
      const mockResponse = mockReviewsMap[lang] || mockReviewsMap.default;
      setReview(mockResponse);
      if (user) {
        const key = `cp_reviews_${user.id}`;
        const saved = JSON.parse(localStorage.getItem(key) || "[]");
        const newReview = { id: Date.now(), language: lang, code, review: mockResponse, createdAt: new Date().toISOString(), lines };
        const updated = [newReview, ...saved].slice(0, 20);
        localStorage.setItem(key, JSON.stringify(updated));
      }
      setLoading(false);
    }, 1200);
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
// VISUALIZER ENGINE — detects the data structure the pasted code is about,
// pulls the real numbers/edges out of it where possible, actually runs the
// matching algorithm, and animates every step. See notes at bottom of file
// re: the difference between this and literally line-stepping arbitrary code.
// =========================================================================

function extractNumberArray(code) {
  const matches = [...code.matchAll(/\[\s*(-?\d+(?:\s*,\s*-?\d+)+)\s*\]/g)];
  if (matches.length) {
    const nums = matches[0][1].split(",").map(n => parseInt(n.trim(), 10));
    if (nums.length >= 2 && nums.length <= 10) return nums;
  }
  return [5, 3, 8, 1, 9, 2];
}

function detectStructureType(code) {
  const c = code.toLowerCase();
  if (/(graph|adjacency|bfs|dfs|breadth[\s-]?first|depth[\s-]?first)/.test(c)) return "graph";
  if (/(treenode|binary\s*tree|bst|inorder|preorder|postorder|\.left\b|\.right\b)/.test(c)) return "tree";
  if (/(listnode|linkedlist|linked\s*list|\.next\b|head\s*=)/.test(c)) return "linkedlist";
  if (/\bqueue\b|enqueue|dequeue|\.shift\(\)/.test(c)) return "queue";
  if (/\bstack\b|\.pop\(\)/.test(c)) return "stack";
  return "array";
}

// ---- Array (sorting) ----
function bubbleSortSteps(input) {
  const arr = [...input];
  const steps = [{ array: [...arr], compare: [], swap: [], sorted: [] }];
  const n = arr.length;
  const sorted = [];
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ array: [...arr], compare: [j, j + 1], swap: [], sorted: [...sorted] });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({ array: [...arr], compare: [], swap: [j, j + 1], sorted: [...sorted] });
      }
    }
    sorted.unshift(n - i - 1);
  }
  sorted.unshift(0);
  steps.push({ array: [...arr], compare: [], swap: [], sorted: arr.map((_, idx) => idx) });
  return steps;
}

const ArrayViz = ({ step }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", justifyContent: "center", padding: "10px" }}>
    {step.array.map((v, idx) => {
      const isCompare = step.compare.includes(idx);
      const isSwap = step.swap.includes(idx);
      const isSorted = step.sorted.includes(idx);
      const color = isSwap ? T.danger : isCompare ? T.warn : isSorted ? T.success : T.violet;
      return (
        <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "17px", background: `${color}22`, border: `2px solid ${color}`, color: T.text1, transition: "all 0.35s ease", boxShadow: (isSwap || isCompare) ? `0 0 14px ${color}66` : "none" }}>{v}</div>
          <span style={{ fontFamily: T.mono, fontSize: "10px", color: T.text3 }}>{idx}</span>
        </div>
      );
    })}
  </div>
);

// ---- Linked List ----
function linkedListSteps(values) {
  const steps = [];
  for (let i = -1; i < values.length; i++) {
    steps.push({ values, currentIndex: i, visited: values.slice(0, Math.max(i, 0)).map((_, idx) => idx) });
  }
  return steps;
}

const LinkedListViz = ({ step }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", padding: "20px 10px" }}>
    {step.values.map((v, idx) => {
      const isCurrent = idx === step.currentIndex;
      const visited = step.visited.includes(idx);
      return (
        <React.Fragment key={idx}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            {isCurrent && <div style={{ fontSize: "10px", color: T.sky, fontFamily: T.mono }}>current</div>}
            <div style={{ width: "56px", height: "56px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "15px", background: isCurrent ? T.grad : visited ? "rgba(32,217,160,0.15)" : "rgba(124,58,237,0.12)", border: `2px solid ${isCurrent ? T.sky : visited ? T.success : T.border2}`, color: T.text1, transition: "all 0.35s ease" }}>{v}</div>
          </div>
          {idx < step.values.length - 1 && <div style={{ color: T.text3, fontSize: "20px" }}>→</div>}
        </React.Fragment>
      );
    })}
    <div style={{ color: T.text3, fontSize: "12px", fontFamily: T.mono, marginLeft: "6px" }}>null</div>
  </div>
);

// ---- Stack (LIFO) — pushes every extracted value on, then pops them all off ----
function stackSteps(values) {
  const steps = [{ stack: [], action: "start", value: null }];
  const s = [];
  values.forEach(v => { s.push(v); steps.push({ stack: [...s], action: "push", value: v }); });
  while (s.length) { const v = s.pop(); steps.push({ stack: [...s], action: "pop", value: v }); }
  steps.push({ stack: [...s], action: "done", value: null });
  return steps;
}

const StackViz = ({ step }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
    <div style={{ fontSize: "12px", fontFamily: T.mono, color: step.action === "push" ? T.success : step.action === "pop" ? T.danger : T.text3, height: "16px" }}>
      {step.action === "push" && `push(${step.value})`}
      {step.action === "pop" && `pop() → ${step.value}`}
      {step.action === "start" && "empty stack"}
      {step.action === "done" && "stack empty"}
    </div>
    <div style={{ display: "flex", flexDirection: "column-reverse", gap: "6px", minHeight: "60px", position: "relative" }}>
      {step.stack.length === 0 && <div style={{ width: "76px", height: "50px", borderRadius: "8px", border: `2px dashed ${T.border2}` }} />}
      {step.stack.map((v, idx) => {
        const isTop = idx === step.stack.length - 1;
        return (
          <div key={idx} style={{ width: "76px", height: "46px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "16px", background: isTop ? "rgba(56,189,248,0.15)" : "rgba(124,58,237,0.12)", border: `2px solid ${isTop ? T.sky : T.border2}`, color: T.text1, transition: "all 0.3s ease", position: "relative" }}>
            {v}
            {isTop && <span style={{ position: "absolute", right: "-52px", fontSize: "10px", color: T.sky, fontFamily: T.mono, whiteSpace: "nowrap" }}>← top</span>}
          </div>
        );
      })}
    </div>
  </div>
);

// ---- Queue (FIFO) — enqueues every extracted value, then dequeues them all ----
function queueSteps(values) {
  const steps = [{ queue: [], action: "start", value: null }];
  const q = [];
  values.forEach(v => { q.push(v); steps.push({ queue: [...q], action: "enqueue", value: v }); });
  while (q.length) { const v = q.shift(); steps.push({ queue: [...q], action: "dequeue", value: v }); }
  steps.push({ queue: [...q], action: "done", value: null });
  return steps;
}

const QueueViz = ({ step }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
    <div style={{ fontSize: "12px", fontFamily: T.mono, color: step.action === "enqueue" ? T.success : step.action === "dequeue" ? T.danger : T.text3, height: "16px" }}>
      {step.action === "enqueue" && `enqueue(${step.value})`}
      {step.action === "dequeue" && `dequeue() → ${step.value}`}
      {step.action === "start" && "empty queue"}
      {step.action === "done" && "queue empty"}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <span style={{ fontSize: "10px", color: T.text3, fontFamily: T.mono }}>front</span>
      {step.queue.length === 0 && <div style={{ width: "56px", height: "56px", borderRadius: "8px", border: `2px dashed ${T.border2}` }} />}
      {step.queue.map((v, idx) => {
        const isFront = idx === 0;
        return (
          <div key={idx} style={{ width: "56px", height: "56px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.mono, fontWeight: "700", fontSize: "16px", background: isFront ? "rgba(56,189,248,0.15)" : "rgba(124,58,237,0.12)", border: `2px solid ${isFront ? T.sky : T.border2}`, color: T.text1, transition: "all 0.3s ease" }}>{v}</div>
        );
      })}
      <span style={{ fontSize: "10px", color: T.text3, fontFamily: T.mono }}>rear</span>
    </div>
  </div>
);

// ---- Binary Tree ----
function buildBstSteps(values) {
  let root = null;
  const steps = [];
  function insert(node, val, path) {
    if (!node) return { id: val + "-" + Math.random().toString(36).slice(2, 6), val, left: null, right: null };
    if (val < node.val) node.left = insert(node.left, val, [...path, "L"]);
    else node.right = insert(node.right, val, [...path, "R"]);
    return node;
  }
  const cloneTree = (n) => n ? { ...n, left: cloneTree(n.left), right: cloneTree(n.right) } : null;
  values.forEach(v => {
    root = insert(root, v, []);
    steps.push({ tree: cloneTree(root), highlight: v, phase: "insert" });
  });
  // inorder traversal pass
  const order = [];
  (function inorder(n) { if (!n) return; inorder(n.left); order.push(n.val); inorder(n.right); })(root);
  order.forEach(v => steps.push({ tree: cloneTree(root), highlight: v, phase: "traverse", order: [...order] }));
  return steps;
}

function layoutTree(node, depth, xMin, xMax, positions) {
  if (!node) return;
  const x = (xMin + xMax) / 2;
  positions[node.val] = { x, y: depth * 70 + 30 };
  layoutTree(node.left, depth + 1, xMin, x, positions);
  layoutTree(node.right, depth + 1, x, xMax, positions);
}

const TreeViz = ({ step }) => {
  const positions = {};
  layoutTree(step.tree, 0, 20, 380, positions);
  const edges = [];
  (function collect(n) {
    if (!n) return;
    if (n.left) edges.push([n.val, n.left.val]);
    if (n.right) edges.push([n.val, n.right.val]);
    collect(n.left); collect(n.right);
  })(step.tree);
  const nodes = [];
  (function collect(n) { if (!n) return; nodes.push(n); collect(n.left); collect(n.right); })(step.tree);

  return (
    <svg viewBox="0 0 400 260" style={{ width: "100%", height: "260px" }}>
      {edges.map(([a, b], i) => (
        <line key={i} x1={positions[a].x} y1={positions[a].y} x2={positions[b].x} y2={positions[b].y} stroke={T.border2} strokeWidth="2" />
      ))}
      {nodes.map(n => {
        const isHighlight = n.val === step.highlight;
        const traversed = step.order && step.order.includes(n.val) && step.order.indexOf(n.val) <= step.order.indexOf(step.highlight);
        const fill = isHighlight ? T.sky : traversed ? T.success : T.violet;
        return (
          <g key={n.id} style={{ transition: "all 0.35s ease" }}>
            <circle cx={positions[n.val].x} cy={positions[n.val].y} r="18" fill={fill} opacity={isHighlight ? 1 : 0.85} style={{ transition: "all 0.35s ease" }} />
            <text x={positions[n.val].x} y={positions[n.val].y + 5} textAnchor="middle" fontSize="13" fontFamily={T.mono} fill="#05050f" fontWeight="700">{n.val}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ---- Graph (BFS) ----
function buildGraph(code) {
  const objMatch = code.match(/\{[^{}]*:\s*\[[^\]]*\][^{}]*\}/);
  if (objMatch) {
    try {
      const jsonish = objMatch[0].replace(/(\w+)\s*:/g, '"$1":').replace(/'/g, '"');
      const parsed = JSON.parse(jsonish);
      const nodes = Object.keys(parsed);
      if (nodes.length >= 3) return parsed;
    } catch (e) { /* fall through to default */ }
  }
  return { A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "F"], D: ["B"], E: ["B", "F"], F: ["C", "E"] };
}

function bfsSteps(graph) {
  const nodes = Object.keys(graph);
  const start = nodes[0];
  const visited = new Set([start]);
  const queue = [start];
  const steps = [{ visited: [...visited], current: null, queue: [...queue], edge: null }];
  while (queue.length) {
    const node = queue.shift();
    steps.push({ visited: [...visited], current: node, queue: [...queue], edge: null });
    for (const neigh of graph[node] || []) {
      if (!visited.has(neigh)) {
        visited.add(neigh);
        queue.push(neigh);
        steps.push({ visited: [...visited], current: node, queue: [...queue], edge: [node, neigh] });
      }
    }
  }
  return { steps, nodes };
}

const GraphViz = ({ graph, nodes, step }) => {
  const R = 100, cx = 150, cy = 130;
  const positions = {};
  nodes.forEach((n, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI - Math.PI / 2;
    positions[n] = { x: cx + R * Math.cos(angle), y: cy + R * Math.sin(angle) };
  });
  const edges = [];
  nodes.forEach(n => (graph[n] || []).forEach(m => {
    if (!edges.some(([a, b]) => (a === n && b === m) || (a === m && b === n))) edges.push([n, m]);
  }));

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center" }}>
      <svg viewBox="0 0 300 260" style={{ width: "280px", height: "260px", flexShrink: 0 }}>
        {edges.map(([a, b], i) => {
          const isActive = step.edge && ((step.edge[0] === a && step.edge[1] === b) || (step.edge[0] === b && step.edge[1] === a));
          return <line key={i} x1={positions[a].x} y1={positions[a].y} x2={positions[b].x} y2={positions[b].y} stroke={isActive ? T.sky : T.border2} strokeWidth={isActive ? 3 : 2} style={{ transition: "all 0.3s ease" }} />;
        })}
        {nodes.map(n => {
          const isCurrent = n === step.current;
          const visited = step.visited.includes(n);
          const fill = isCurrent ? T.sky : visited ? T.success : T.violet;
          return (
            <g key={n}>
              <circle cx={positions[n].x} cy={positions[n].y} r="20" fill={fill} opacity={isCurrent ? 1 : 0.85} style={{ transition: "all 0.35s ease" }} />
              <text x={positions[n].x} y={positions[n].y + 5} textAnchor="middle" fontSize="13" fontFamily={T.mono} fill="#05050f" fontWeight="700">{n}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ fontFamily: T.mono, fontSize: "12px", color: T.text2 }}>
        <div style={{ marginBottom: "10px" }}><span style={{ color: T.text3 }}>visiting: </span><span style={{ color: T.sky }}>{step.current ?? "—"}</span></div>
        <div><span style={{ color: T.text3 }}>queue: </span><span style={{ color: T.text1 }}>[{step.queue.join(", ")}]</span></div>
      </div>
    </div>
  );
};

const VisualizerPage = ({ user, setPage }) => {
  const [code, setCode] = useState(`// Bubble Sort — try editing the array!\nfunction bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n - 1; i++) {\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j+1]) {\n        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}\n\nconst array = [5, 3, 8, 1, 9, 2];\nbubbleSort(array);`);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { type, steps, extra }
  const [curStep, setCurStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playRef = useRef(null);

  const handleVisualize = () => {
    if (!code.trim()) return;
    setLoading(true); setResult(null); setPlaying(false);
    setTimeout(() => {
      const type = detectStructureType(code);
      let steps, extra = {};
      if (type === "array") {
        steps = bubbleSortSteps(extractNumberArray(code));
      } else if (type === "linkedlist") {
        steps = linkedListSteps(extractNumberArray(code));
      } else if (type === "tree") {
        steps = buildBstSteps(extractNumberArray(code));
      } else if (type === "stack") {
        steps = stackSteps(extractNumberArray(code));
      } else if (type === "queue") {
        steps = queueSteps(extractNumberArray(code));
      } else {
        const graph = buildGraph(code);
        const { steps: s, nodes } = bfsSteps(graph);
        steps = s; extra = { graph, nodes };
      }
      setResult({ type, steps, extra });
      setCurStep(0);
      if (user) {
        const key = `cp_visualizations_${user.id}`;
        const saved = JSON.parse(localStorage.getItem(key) || "[]");
        const entry = { id: Date.now(), type, createdAt: new Date().toISOString(), stepCount: steps.length };
        localStorage.setItem(key, JSON.stringify([entry, ...saved].slice(0, 20)));
      }
      setLoading(false);
    }, 900);
  };

  useEffect(() => {
    if (playing && result) {
      playRef.current = setInterval(() => {
        setCurStep(s => {
          if (s >= result.steps.length - 1) { setPlaying(false); return s; }
          return s + 1;
        });
      }, 700);
    }
    return () => clearInterval(playRef.current);
  }, [playing, result]);

  const step = result?.steps?.[curStep];
  const typeLabel = { array: "Array · Sorting", linkedlist: "Linked List · Traversal", tree: "Binary Tree · Insert & Inorder", stack: "Stack · Push & Pop (LIFO)", queue: "Queue · Enqueue & Dequeue (FIFO)", graph: "Graph · Breadth-First Search" };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      {!user && <div style={{ padding: "10px 16px 0" }}><LoginToSaveBanner setPage={setPage} /></div>}
      <div style={{ height: "52px", background: "rgba(8,6,20,0.98)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexWrap: "wrap", gap: "8px" }}>
        <span style={{ fontSize: "11px", color: T.text2, fontWeight: "500" }}>Code Visualizer — auto-detects array / stack / queue / linked list / tree / graph code</span>
        <button onClick={handleVisualize} disabled={loading} style={{ padding: "8px 20px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none" }}>{loading ? "ANALYZING..." : "VISUALIZE"}</button>
      </div>
      <div className="split-panel" style={{ flex: 1, overflow: "hidden" }}>
        <div className="panel-left" style={{ width: "45%", borderRight: `1px solid ${T.border}`, background: "rgba(5,4,15,0.97)", padding: "20px" }}>
          <textarea value={code} onChange={e => setCode(e.target.value)} spellCheck={false} style={{ width: "100%", height: "100%", background: "transparent", color: T.text1, border: "none", outline: "none", fontFamily: T.mono, fontSize: "12px", resize: "none" }} />
        </div>
        <div className="panel-right" style={{ width: "55%", padding: "20px", background: "rgba(4,3,12,0.99)", overflow: "auto" }}>
          {loading && <div style={{ textAlign: "center", padding: "40px" }}><div style={{ width: "34px", height: "34px", border: `2.5px solid ${T.border}`, borderTop: `2.5px solid ${T.violet}`, borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} /><p style={{ marginTop: "16px", color: T.text3 }}>Detecting structure & tracing steps...</p></div>}
          {result && !loading && (
            <div>
              <h3 style={{ color: T.violet, marginBottom: "16px", fontWeight: "700" }}>{typeLabel[result.type]}</h3>
              <div style={{ background: T.bgCard, borderRadius: "12px", padding: "18px", marginBottom: "16px", border: `1px solid ${T.border2}`, minHeight: "220px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {result.type === "array" && <ArrayViz step={step} />}
                {result.type === "linkedlist" && <LinkedListViz step={step} />}
                {result.type === "tree" && <TreeViz step={step} />}
                {result.type === "stack" && <StackViz step={step} />}
                {result.type === "queue" && <QueueViz step={step} />}
                {result.type === "graph" && <GraphViz graph={result.extra.graph} nodes={result.extra.nodes} step={step} />}
              </div>
              <div style={{ display: "flex", gap: "8px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
                <button onClick={() => { setPlaying(false); setCurStep(Math.max(0, curStep - 1)); }} disabled={curStep === 0} style={{ padding: "6px 14px", borderRadius: "6px", background: "rgba(124,58,237,0.2)", border: `1px solid ${T.border}`, color: curStep === 0 ? T.text3 : T.text1, cursor: curStep === 0 ? "not-allowed" : "pointer", fontWeight: "600" }}>Prev</button>
                <button onClick={() => setPlaying(p => !p)} style={{ padding: "6px 18px", borderRadius: "6px", background: T.grad, border: "none", color: "#fff", fontWeight: "700" }}>{playing ? "Pause" : "Play"}</button>
                <span style={{ padding: "6px 14px", color: T.text2, fontFamily: T.mono, fontSize: "12px" }}>{curStep + 1} / {result.steps.length}</span>
                <button onClick={() => { setPlaying(false); setCurStep(Math.min(result.steps.length - 1, curStep + 1)); }} disabled={curStep === result.steps.length - 1} style={{ padding: "6px 14px", borderRadius: "6px", background: "rgba(124,58,237,0.2)", border: `1px solid ${T.border}`, color: curStep === result.steps.length - 1 ? T.text3 : T.text1, cursor: curStep === result.steps.length - 1 ? "not-allowed" : "pointer", fontWeight: "600" }}>Next</button>
              </div>
            </div>
          )}
          {!result && !loading && <div style={{ textAlign: "center", padding: "40px", color: T.text3, fontSize: "13px", lineHeight: "1.8" }}>Paste array, stack, queue, linked list, tree, or graph code on the left, then click <strong style={{ color: T.sky }}>VISUALIZE</strong>.<br />The engine detects the structure, pulls out real values, and animates the matching algorithm.</div>}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// DASHBOARD PAGE — overview of a logged-in user's activity, built from the
// SAME localStorage keys Review/Visualizer already write to
// (cp_reviews_<id> / cp_visualizations_<id>). No new data model, no backend
// calls, no invented stats — everything here is computed from real usage.
// =========================================================================
const LANG_COLORS = { javascript: T.warn, python: T.sky, typescript: T.blue, java: T.danger, html: "#e34c26", css: T.violet, cpp: "#00599c", sql: T.success, bash: T.text2, json: "#f5f5f5" };

function useDashboardData(user) {
  return useMemo(() => {
    const reviews = user ? JSON.parse(localStorage.getItem(`cp_reviews_${user.id}`) || "[]") : [];
    const visualizations = user ? JSON.parse(localStorage.getItem(`cp_visualizations_${user.id}`) || "[]") : [];

    const activity = [...reviews.map(r => ({ ...r, kind: "review" })), ...visualizations.map(v => ({ ...v, kind: "visualize" }))]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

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
    reviews.forEach(r => { langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
    const languages = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
    const totalLangCount = languages.reduce((s, [, c]) => s + c, 0) || 1;

    const totalLines = reviews.reduce((sum, r) => sum + (r.lines || 0), 0);

    const badges = [
      { id: "first-review", label: "First review", desc: "Ran your first code review", achieved: reviews.length >= 1 },
      { id: "getting-serious", label: "Getting serious", desc: "10+ reviews logged", achieved: reviews.length >= 10 },
      { id: "polyglot", label: "Polyglot", desc: "Reviewed 3+ languages", achieved: languages.length >= 3 },
      { id: "visual-thinker", label: "Visual thinker", desc: "Ran your first visualization", achieved: visualizations.length >= 1 },
      { id: "on-a-roll", label: "On a roll", desc: "3-day activity streak", achieved: streak >= 3 },
    ];

    return { reviews, visualizations, activity, days, counts, streak, languages, totalLangCount, totalLines, badges };
  }, [user]);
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
        <div key={`${a.kind}-${a.id}`} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", background: "rgba(255,255,255,0.02)", borderRadius: "10px", border: `1px solid ${T.border}` }}>
          <div style={{ width: "30px", height: "30px", borderRadius: "8px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", fontFamily: T.mono, background: a.kind === "review" ? "rgba(56,189,248,0.12)" : "rgba(168,85,247,0.14)", color: a.kind === "review" ? T.sky : T.violet, border: `1px solid ${a.kind === "review" ? "rgba(56,189,248,0.3)" : T.border2}` }}>
            {a.kind === "review" ? "RV" : "VZ"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "13px", fontWeight: "600", color: T.text1, textTransform: "capitalize" }}>
              {a.kind === "review" ? `Reviewed ${a.language} code` : `Visualized a ${a.type}`}
            </div>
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
  const { reviews, visualizations, activity, days, counts, streak, languages, totalLangCount, totalLines, badges } = useDashboardData(user);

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
            <p style={{ fontSize: "13px", color: T.text2 }}>{user.email} · Member since {new Date(user.joinedDate).toLocaleDateString(undefined, { month: "long", year: "numeric" })}</p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
          <StatPill label="Total reviews" value={reviews.length} color={T.violet} />
          <StatPill label="Visualizations" value={visualizations.length} color={T.sky} />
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
      </div>
    </div>
  );
};

// =========================================================================
// PROFILE PAGE
// =========================================================================
const ProfilePage = ({ user, onAuth }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || "", bio: user?.bio || "" });
  const [success, setSuccess] = useState("");
  const savedReviews = JSON.parse(localStorage.getItem(`cp_reviews_${user?.id}`) || "[]");

  const handleUpdate = () => {
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("cp_current_user", JSON.stringify(updatedUser));
    AuthStore.update(updatedUser);
    onAuth(updatedUser);
    setSuccess("Profile updated successfully");
    setTimeout(() => setSuccess(""), 3000);
    setEditing(false);
  };

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "8px", letterSpacing: "-0.02em" }}><GradText>Profile</GradText></h1>
          <p style={{ color: T.text2 }}>Manage your account and view your coding journey</p>
        </div>
        <div className="grid-4" style={{ marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.violet }}>{savedReviews.length}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Total Reviews</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.sky }}>{savedReviews.reduce((sum, r) => sum + (r.lines || 0), 0)}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Lines Reviewed</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.success }}>A-</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Avg Quality</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.warn }}>{new Set(savedReviews.map(r => r.language)).size}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Languages</div></div>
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
              {savedReviews.length === 0 ? <p style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No reviews yet. Start reviewing code!</p> : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {savedReviews.slice(0, 5).map((review) => (
                    <div key={review.id} style={{ padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: `1px solid ${T.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px", flexWrap: "wrap", gap: "6px" }}>
                        <div><span style={{ fontSize: "11px", color: T.sky, background: "rgba(56,189,248,0.1)", padding: "3px 10px", borderRadius: "4px", fontFamily: T.mono }}>{review.language}</span><span style={{ fontSize: "11px", color: T.text3, marginLeft: "8px" }}>{new Date(review.createdAt).toLocaleDateString()}</span></div>
                      </div>
                      <div style={{ fontSize: "12px", color: T.text2, marginBottom: "8px", lineHeight: "1.6", maxHeight: "60px", overflow: "hidden" }}>{review.code?.substring(0, 150)}...</div>
                      <div style={{ fontSize: "11px", color: T.text3 }}>{review.lines || 0} lines</div>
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
// HISTORY PAGE
// =========================================================================
const HistoryPage = ({ user }) => {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const activities = useMemo(() => {
    const reviews = JSON.parse(localStorage.getItem(`cp_reviews_${user?.id}`) || "[]").map(r => ({ id: `r-${r.id}`, type: "review", title: `Code Review - ${r.language}`, description: `Reviewed ${r.lines || 0} lines of code`, language: r.language, createdAt: r.createdAt }));
    const visualizations = JSON.parse(localStorage.getItem(`cp_visualizations_${user?.id}`) || "[]").map(v => ({ id: `v-${v.id}`, type: "visualize", title: `Visualization - ${v.type}`, description: `Traced ${v.stepCount} steps`, language: v.type, createdAt: v.createdAt }));
    return [...reviews, ...visualizations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [user]);

  const filtered = activities.filter(a => (filter === "all" || a.type === filter) && (!searchTerm || a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.language?.toLowerCase().includes(searchTerm.toLowerCase())));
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
        {filtered.length === 0 ? (<div style={{ textAlign: "center", padding: "60px 20px", background: T.bgCard, borderRadius: "16px", border: `1px solid ${T.border}` }}><div style={{ color: T.text3, fontSize: "14px", fontFamily: T.mono }}>No activity yet. Start reviewing or visualizing code!</div></div>) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {filtered.map((activity) => (
              <div key={activity.id} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: `linear-gradient(135deg,${getTypeColor(activity.type)}22,${getTypeColor(activity.type)}11)`, border: `1px solid ${getTypeColor(activity.type)}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontFamily: T.mono, color: getTypeColor(activity.type), fontWeight: "700" }}>{activity.type?.substring(0, 2).toUpperCase()}</div>
                    <div><div style={{ fontWeight: "600", color: T.text1 }}>{activity.title}</div><div style={{ fontSize: "11px", color: T.text3, marginTop: "4px" }}>{new Date(activity.createdAt).toLocaleString()}</div></div>
                  </div>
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
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("cp_current_user")); } catch { return null; } });

  const setPageAndPersist = (newPage) => { setPage(newPage); sessionStorage.setItem("currentPage", newPage); };
  const onAuth = (u) => setUser(u);
  const onLogout = () => { localStorage.removeItem("cp_current_user"); sessionStorage.removeItem("currentPage"); setUser(null); setPage("home"); };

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
NOTES :
=============================================================================
1) AUTH / HISTORY
   - Review and Visualizer both work with zero login now. History (localStorage
     cp_reviews_<id> / cp_visualizations_<id>) is only written when `user` is set.
   - Login/signup use a localStorage "users table" (AuthStore) so any signup
     you create can actually log back in — no more hardcoded demo-only account.
   - This is still NOT real auth (plaintext password in localStorage). Once you
     wire your Express + MongoDB backend, replace AuthStore.signup/login with
     fetch() calls to your /api/auth/signup and /api/auth/login routes, and swap
     the cp_reviews_/cp_visualizations_ localStorage reads/writes for calls to
     your /history endpoints (which per your backend already exist).

2) VISUALIZER — how the detection actually works
   - detectStructureType() looks for keywords (graph/bfs/dfs, TreeNode/left/right,
     ListNode/next/head) to classify the pasted code as array / linked list /
     tree / graph.
   - extractNumberArray() / buildGraph() pull real numbers or a real adjacency
     object out of the code text with regex, falling back to a sensible default
     if nothing parseable is found.
   - It then RUNS a real matching algorithm (bubble sort / BST insert + inorder
     / BFS / list traversal) on that real data and animates every step.
   - What it does NOT do: literally execute your arbitrary pasted code line by
     line. That would require a sandboxed interpreter (e.g. a Web Worker running
     an instrumented JS engine, or shipping the code to a backend sandbox) that
     traces actual variable state at each line. If you want that level of
     fidelity, tell me and I can sketch the architecture for it — it is a much
     bigger lift than the pattern-detection approach used here.

3) VISUALIZER — array/stack/queue fix
   - Array used to render as bar heights, which read like a bar/graph chart
     instead of an array. Now renders as fixed-size boxes with the value
     centered and the index below, same compare/swap/sorted color coding.
   - Stack and Queue didn't exist before — any push/pop code just fell
     through to the array sorter. Added detectStructureType branches
     (\\bqueue\\b/enqueue/dequeue/.shift() → queue, \\bstack\\b/.pop() → stack),
     stackSteps()/queueSteps() that push-then-pop or enqueue-then-dequeue
     every extracted value, and StackViz/QueueViz — a vertical box tower
     with a "top" pointer for stack, a horizontal box row with front/rear
     labels for queue.

4) RESPONSIVE
   - Breakpoints added at 900px (tablet: hamburger nav, single-column split
     panels) and 560px (small phones: 2-col stat grid). Test at those widths.

5) DASHBOARD (new)
   - Added a Dashboard page, visible in the navbar and account dropdown only
     when logged in (`{user && navItem("dashboard", "Dashboard")}`).
   - Pulls activity straight from cp_reviews_<id> / cp_visualizations_<id> —
     no new storage keys, no backend calls yet. Stats shown: total reviews,
     visualizations, lines reviewed, day streak, a 14-day activity chart,
     recent activity feed, a language breakdown donut, and threshold-based
     badges (first review, 10+ reviews, 3+ languages, first visualization,
     3-day streak).
   - When you wire the real backend, point useDashboardData() at your
     /history and /reviews endpoints instead of localStorage and this page
     needs no other changes.

6) If you share your Express backend (routes for /review, /visualize, /history,
   /auth) I can wire this frontend to hit the real endpoints instead of the
   mock functions above.
=============================================================================
*/