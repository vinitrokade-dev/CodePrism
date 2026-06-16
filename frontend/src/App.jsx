import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom/client";


// --- Constants ---
const T = {
  bg: "#05050f", bgCard: "rgba(12,10,30,0.85)", bgInput: "rgba(15,12,35,0.9)",
  border: "rgba(120,80,255,0.18)", border2: "rgba(120,80,255,0.38)",
  purple: "#7c3aed", violet: "#a855f7", blue: "#3b82f6", sky: "#38bdf8",
  text1: "#ede9fe", text2: "#a78bfa", text3: "#4c3d7a",
  mono: "'Fira Code', 'JetBrains Mono', monospace",
  sans: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  grad: "linear-gradient(135deg,#6d28d9,#3b82f6)", gradText: "linear-gradient(90deg,#a78bfa,#38bdf8)",
  success: "#20d9a0", danger: "#f87171", warn: "#f59e0b",
};

const LANGUAGES = ["javascript", "python", "typescript", "java", "html", "css", "cpp", "sql", "bash", "json"];
const EXT_MAP = { javascript: "js", typescript: "ts", python: "py", cpp: "cpp", java: "java", html: "html", css: "css", sql: "sql", bash: "sh", json: "json" };
const PERSISTENT_PAGES = ["review", "visualize", "profile", "history"];

// --- Mock Data & Simulated API ---
const mockUser = { id: "1", name: "Alex Developer", email: "alex@example.com", bio: "Full-stack developer passionate about clean code", joinedDate: "2024-01-15" };
const mockReviews = [
  { id: "1", language: "javascript", code: "function add(a,b) { return a + b; }", createdAt: "2024-01-20", lines: 3 },
  { id: "2", language: "python", code: "def greet(name):\n    print(f'Hello {name}')", createdAt: "2024-01-25", lines: 2 },
  { id: "3", language: "typescript", code: "interface User { id: number; name: string; }", createdAt: "2024-02-01", lines: 1 },
];
const mockHistory = [
  { id: "1", type: "review", title: "Code Review - javascript", description: "Reviewed 15 lines of code", language: "javascript", createdAt: "2024-02-10T10:30:00" },
  { id: "2", type: "visualize", title: "Visualization - sorting", description: "Visualized bubble sort algorithm", language: "javascript", createdAt: "2024-02-09T15:20:00" },
  { id: "3", type: "review", title: "Code Review - python", description: "Reviewed 8 lines of code", language: "python", createdAt: "2024-02-08T09:15:00" },
];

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

// --- Global Styles ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Fira+Code:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #05050f; color: #ede9fe; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 4px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes orb { 0%,100% { transform: translate(0,0); } 33% { transform: translate(30px,-20px); } 66% { transform: translate(-20px,15px); } }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes borderGlow { 0%,100% { box-shadow: 0 0 20px rgba(124,58,237,0.25); } 50% { box-shadow: 0 0 40px rgba(168,85,247,0.4); } }
    input, textarea, select { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; outline: none; }
    button { cursor: pointer; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
    .mono { font-family: 'Fira Code', monospace; }
  `}</style>
);

// --- Components ---
const MeshBg = () => (
  <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
    <div style={{ position: "absolute", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.28) 0%,transparent 70%)", top: "-200px", left: "-100px", animation: "orb 12s ease-in-out infinite" }} />
    <div style={{ position: "absolute", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.18) 0%,transparent 70%)", bottom: "-150px", right: "-100px", animation: "orb 15s ease-in-out infinite reverse" }} />
    <div style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(168,85,247,0.15) 0%,transparent 70%)", top: "40%", left: "40%", animation: "orb 10s ease-in-out infinite 3s" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(120,80,255,0.07) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
  </div>
);

const GradText = ({ children }) => (
  <span style={{ background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{children}</span>
);

const Navbar = ({ page, setPage, user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setShowDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", height: "60px", background: "rgba(5,5,15,0.85)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "14px", fontWeight: "900", color: "#fff", fontFamily: T.mono }}>CP</span>
          </div>
          <span style={{ fontSize: "18px", fontWeight: "800", letterSpacing: "0.02em", background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>CodePrism</span>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          {[["home", "Home"], ["review", "Review"], ["visualize", "Visualize"]].map(([p, l]) => (
            <button key={p} onClick={() => setPage(p)} style={{ padding: "6px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: page === p ? "rgba(124,58,237,0.2)" : "transparent", color: page === p ? T.violet : T.text2, border: page === p ? `1px solid ${T.border2}` : "1px solid transparent", transition: "all 0.2s" }}>{l}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        {user ? (
          <div style={{ position: "relative" }} ref={dropdownRef}>
            <div onClick={() => setShowDropdown(!showDropdown)} style={{ width: "38px", height: "38px", borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: `2px solid ${T.border2}`, transition: "all 0.2s" }}>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#fff" }}>{user.name?.charAt(0).toUpperCase() || "U"}</span>
            </div>
            {showDropdown && (
              <div style={{ position: "absolute", top: "50px", right: 0, width: "220px", background: T.bgCard, border: `1px solid ${T.border2}`, borderRadius: "12px", backdropFilter: "blur(20px)", boxShadow: "0 20px 40px rgba(0,0,0,0.3)", overflow: "hidden", zIndex: 200, animation: "fadeUp 0.2s ease" }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ fontWeight: "700", color: T.text1 }}>{user.name}</div>
                  <div style={{ fontSize: "11px", color: T.text3 }}>{user.email}</div>
                </div>
                <button onClick={() => { setPage("profile"); setShowDropdown(false); }} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px", transition: "all 0.2s" }}>Profile</button>
                <button onClick={() => { setPage("history"); setShowDropdown(false); }} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px", transition: "all 0.2s" }}>Activity History</button>
                <button onClick={onLogout} style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.danger, cursor: "pointer", fontSize: "13px", borderTop: `1px solid ${T.border}`, transition: "all 0.2s" }}>Log out</button>
              </div>
            )}
          </div>
        ) : (
          <>
            <button onClick={() => setPage("login")} style={{ padding: "7px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: "transparent", color: T.text2, border: `1px solid ${T.border2}` }}>Log in</button>
            <button onClick={() => setPage("signup")} style={{ padding: "7px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 20px rgba(99,60,255,0.4)" }}>Sign up</button>
          </>
        )}
      </div>
    </nav>
  );
};

// --- Home Page ---
const HomePage = ({ setPage }) => {
  const features = [
    { icon: "⚡", title: "AI Code Review", desc: "Instant review — bugs, best practices, performance across 18+ languages.", page: "review", live: true },
    { icon: "📊", title: "Code Visualizer", desc: "Watch your code execute step by step — trees, graphs, stacks and more.", page: "visualize", live: true },
    { icon: "🔄", title: "Code Converter", desc: "Translate between languages — Python to JS, Java to Go, and more.", live: false },
    { icon: "📘", title: "Doc Generator", desc: "Auto-generate README, inline comments, and API docs from your codebase.", live: false },
    { icon: "🐞", title: "Debug Assistant", desc: "Paste your error, get root cause analysis and fix suggestions instantly.", live: false },
    { icon: "📜", title: "Review History", desc: "Save and revisit all past reviews. Track your code quality over time.", live: true },
  ];
  const DEV_QUOTE = { text: "First, solve the problem. Then, write the code.", author: "– John Johnson" };

  return (
    <div style={{ minHeight: "100vh", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: "48px", padding: "64px 64px 72px", minHeight: "calc(100vh - 60px)", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ animation: "fadeUp 0.8s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "100px", background: "rgba(124,58,237,0.12)", border: `1px solid ${T.border2}`, marginBottom: "28px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: T.violet, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: "11px", fontWeight: "700", color: T.violet, letterSpacing: "0.08em" }}>AI-POWERED DEVELOPER TOOLKIT</span>
          </div>
          <h1 style={{ fontSize: "clamp(40px,4.5vw,68px)", fontWeight: "800", lineHeight: "1.05", letterSpacing: "-0.03em", marginBottom: "20px" }}>Code smarter.<br /><GradText>Ship faster.</GradText></h1>
          <p style={{ fontSize: "16px", color: T.text2, maxWidth: "420px", marginBottom: "40px", lineHeight: "1.75", fontWeight: "400" }}>CodePrism reviews your code, visualizes logic, and accelerates learning — all powered by AI, built for developers.</p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <button onClick={() => setPage("review")} style={{ padding: "13px 28px", borderRadius: "12px", fontSize: "15px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 32px rgba(99,60,255,0.5)", transition: "all 0.2s" }}>Start Reviewing</button>
            <button onClick={() => setPage("visualize")} style={{ padding: "13px 28px", borderRadius: "12px", fontSize: "15px", fontWeight: "600", background: "rgba(255,255,255,0.04)", color: T.text1, border: `1px solid ${T.border2}`, transition: "all 0.2s" }}>Try Visualizer</button>
          </div>
        </div>
        <div style={{ position: "relative", height: "380px", animation: "fadeUp 1s 0.2s ease both", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <div style={{ background: "rgba(12,10,28,0.85)", backdropFilter: "blur(14px)", borderRadius: "28px", padding: "32px 28px", border: `1px solid ${T.border2}`, width: "100%", maxWidth: "420px", textAlign: "center", boxShadow: "0 30px 40px -20px rgba(0,0,0,0.6)" }}>
            <div style={{ fontSize: "11px", fontFamily: T.mono, color: T.violet, letterSpacing: "1px", marginBottom: "16px" }}>✦ DEVS' CORNER ✦</div>
            <div style={{ fontSize: "18px", fontWeight: "500", lineHeight: "1.6", color: "#e0d6ff", fontStyle: "italic" }}>"{DEV_QUOTE.text}"</div>
            <div style={{ marginTop: "16px", fontSize: "12px", fontFamily: T.mono, color: T.text3 }}>{DEV_QUOTE.author}</div>
          </div>
        </div>
      </div>
      <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.5) 30%,rgba(99,102,241,0.7) 50%,rgba(59,130,246,0.5) 70%,transparent)" }} />
      <div style={{ display: "flex", justifyContent: "center", gap: "4rem", padding: "2.5rem 2rem", flexWrap: "wrap" }}>
        {[["3+", "AI Tools Live"], ["12+", "Languages"], ["100%", "Free to start"], ["0ms", "Setup time"]].map(([n, l], i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: "800", fontFamily: T.mono, background: T.gradText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{n}</div>
            <div style={{ fontSize: "11px", color: T.text3, marginTop: "4px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 3rem" }}>
        <div style={{ fontSize: "11px", color: T.violet, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px", fontFamily: T.mono }}>Features</div>
        <h2 style={{ fontSize: "34px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-0.03em" }}>Everything a dev needs</h2>
        <p style={{ fontSize: "14px", color: T.text2, marginBottom: "2.5rem", lineHeight: "1.7", fontWeight: "400" }}>Built by devs, for devs. Start with Review and Visualizer — more incoming.</p>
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
      <div style={{ textAlign: "center", padding: "5rem 2rem 6rem", borderTop: `1px solid ${T.border}` }}>
        <h2 style={{ fontSize: "42px", fontWeight: "800", marginBottom: "12px", letterSpacing: "-0.02em" }}>Ready to <GradText>level up?</GradText></h2>
        <p style={{ color: T.text2, marginBottom: "2rem", fontSize: "15px", fontWeight: "400" }}>Join thousands of developers shipping cleaner code.</p>
        <button onClick={() => setPage("signup")} style={{ padding: "14px 40px", borderRadius: "12px", fontSize: "15px", fontWeight: "700", background: T.grad, color: "#fff", border: "none", boxShadow: "0 0 40px rgba(99,60,255,0.5)", transition: "all 0.2s" }}>Get Started Free</button>
      </div>
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: "1.5rem 2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "rgba(255,255,255,0.2)" }}>
        <span style={{ fontFamily: T.mono, fontWeight: "700", background: "linear-gradient(135deg,#8b5cf6,#3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>CODEPRISM</span>
        <span>Built by devs, for devs — 2026</span>
      </footer>
    </div>
  );
};

// --- Auth Page (Mock) ---
const AuthPage = ({ type, setPage, onAuth }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLogin = type === "login";

  const handleSubmit = async () => {
    if (!form.email || !form.password || (!isLogin && !form.name)) { setError("Please fill in all fields"); return; }
    setLoading(true); setError("");
    setTimeout(() => {
      if (form.email === "demo@example.com" && form.password === "password") {
        localStorage.setItem("user", JSON.stringify({ ...mockUser, email: form.email }));
        onAuth({ ...mockUser, email: form.email });
        setPage("home");
      } else if (!isLogin) {
        localStorage.setItem("user", JSON.stringify({ ...mockUser, name: form.name, email: form.email }));
        onAuth({ ...mockUser, name: form.name, email: form.email });
        setPage("home");
      } else {
        setError("Invalid credentials. Try demo@example.com / password");
      }
      setLoading(false);
    }, 800);
  };

  const inputStyle = { width: "100%", padding: "13px 16px", borderRadius: "10px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "14px", display: "block", transition: "border 0.2s", marginBottom: "14px" };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 20px 40px", position: "relative", zIndex: 1 }}>
      <div style={{ width: "100%", maxWidth: "420px", animation: "fadeUp 0.6s ease both" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "900", margin: "0 auto 14px", fontFamily: T.mono, color: "#fff" }}>CP</div>
          <h1 style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.02em", marginBottom: "6px" }}>{isLogin ? "Welcome back" : "Create account"}</h1>
          <p style={{ color: T.text2, fontSize: "14px", fontWeight: "400" }}>{isLogin ? "Sign in to your CodePrism account" : "Start reviewing code with AI today"}</p>
        </div>
        <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "32px", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
          {!isLogin && (<><label style={{ fontSize: "12px", fontWeight: "700", color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: "6px" }}>FULL NAME</label><input style={inputStyle} placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></>)}
          <label style={{ fontSize: "12px", fontWeight: "700", color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: "6px" }}>EMAIL</label>
          <input style={inputStyle} type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <label style={{ fontSize: "12px", fontWeight: "700", color: T.text2, letterSpacing: "0.06em", display: "block", marginBottom: "6px" }}>PASSWORD</label>
          <input style={{ ...inputStyle, marginBottom: "22px" }} type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          {error && <div style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "10px 14px", color: "#f87171", fontSize: "12px", marginBottom: "14px" }}>! {error}</div>}
          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", padding: "13px", borderRadius: "10px", fontSize: "15px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none", boxShadow: loading ? "none" : "0 0 24px rgba(99,60,255,0.4)", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            {loading ? (<><span style={{ width: "14px", height: "14px", border: "2px solid #4c3d7a", borderTop: "2px solid #38bdf8", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />Processing...</>) : (isLogin ? "Sign in" : "Create account")}
          </button>
          <p style={{ fontSize: "12px", color: T.text3, textAlign: "center" }}>Demo: demo@example.com / password</p>
        </div>
        <p style={{ textAlign: "center", marginTop: "22px", fontSize: "13px", color: T.text2 }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setPage(isLogin ? "signup" : "login")} style={{ color: T.violet, fontWeight: "600", cursor: "pointer" }}>{isLogin ? "Sign up" : "Log in"}</span>
        </p>
      </div>
    </div>
  );
};

// --- Review Page ---
const ReviewPage = () => {
  const [code, setCode] = useState(`// Paste your code here and click Review\nfunction greet(name) {\n  console.log("Hello, " + name)\n}\n\ngreet("World");`);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("javascript");
  const [error, setError] = useState("");
  const [savedReviews, setSavedReviews] = useState(() => {
    const saved = localStorage.getItem("savedReviews");
    return saved ? JSON.parse(saved) : [];
  });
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
      const newReview = {
        id: Date.now(),
        language: lang,
        code: code,
        review: mockResponse,
        createdAt: new Date().toISOString(),
        lines: lines
      };
      const updated = [newReview, ...savedReviews].slice(0, 10);
      setSavedReviews(updated);
      localStorage.setItem("savedReviews", JSON.stringify(updated));
      setLoading(false);
    }, 1500);
  };

  const renderReview = (text) => text.split("\n").map((line, i) => {
    if (line.startsWith("##")) return <div key={i} style={{ color: T.violet, fontWeight: "700", fontSize: "14px", marginTop: "18px", marginBottom: "7px", fontFamily: T.mono, borderBottom: `1px solid ${T.border}`, paddingBottom: "5px" }}>{line.replace(/##\s?/, "")}</div>;
    if (line.startsWith("- ")) return <div key={i} style={{ color: "#c4b5fd", fontSize: "12.5px", lineHeight: "1.75", display: "flex", gap: "8px", marginBottom: "2px" }}><span style={{ color: T.sky, flexShrink: 0 }}>›</span><span>{line.slice(2)}</span></div>;
    if (!line.trim()) return <div key={i} style={{ height: "6px" }} />;
    return <div key={i} style={{ color: T.text2, fontSize: "12.5px", lineHeight: "1.75" }}>{line}</div>;
  });

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      <div style={{ height: "48px", background: "rgba(8,6,20,0.95)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0 }}>
        <div style={{ padding: "4px 12px", borderRadius: "6px 6px 0 0", background: T.bg, border: `1px solid ${T.border}`, borderBottom: `1px solid ${T.bg}`, fontSize: "11px", fontFamily: T.mono, color: T.sky, marginBottom: "-1px" }}>main.{EXT_MAP[lang] || lang}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: "rgba(20,15,45,0.9)", color: T.violet, border: `1px solid ${T.border}`, borderRadius: "6px", padding: "5px 10px", fontSize: "12px", fontFamily: T.mono }}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={handleReview} disabled={loading} style={{ padding: "7px 18px", borderRadius: "7px", fontSize: "12px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none", letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: "7px", boxShadow: loading ? "none" : "0 0 16px rgba(99,60,255,0.4)" }}>
            {loading ? (<><span style={{ width: "10px", height: "10px", border: `2px solid ${T.text3}`, borderTop: `2px solid ${T.sky}`, borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />REVIEWING...</>) : "REVIEW CODE"}
          </button>
        </div>
      </div>
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ width: "50%", display: "flex", flexDirection: "column", borderRight: `1px solid ${T.border}` }}>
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
        <div style={{ width: "50%", display: "flex", flexDirection: "column" }}>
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

// --- Profile Page ---
const ProfilePage = ({ user, onAuth }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || "", bio: user?.bio || "" });
  const [success, setSuccess] = useState("");
  const savedReviews = JSON.parse(localStorage.getItem("savedReviews") || "[]");

  const handleUpdate = () => {
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    onAuth(updatedUser);
    setSuccess("Profile updated successfully");
    setTimeout(() => setSuccess(""), 3000);
    setEditing(false);
  };

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-0.02em" }}><GradText>Profile</GradText></h1>
          <p style={{ color: T.text2, fontWeight: "400" }}>Manage your account and view your coding journey</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.violet }}>{savedReviews.length}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Total Reviews</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.sky }}>{savedReviews.reduce((sum, r) => sum + (r.lines || 0), 0)}</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Lines Reviewed</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.success }}>A-</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Avg Quality</div></div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}><div style={{ fontSize: "32px", fontWeight: "800", color: T.warn }}>5</div><div style={{ fontSize: "12px", color: T.text2, marginTop: "4px", fontWeight: "500" }}>Languages</div></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px" }}>
          <div style={{ animation: "fadeUp 0.6s ease both 0.2s" }}>
            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px", backdropFilter: "blur(10px)" }}>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <div style={{ width: "100px", height: "100px", margin: "0 auto 16px", borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px", fontWeight: "bold" }}>{user?.name?.charAt(0) || "U"}</div>
                {!editing ? (
                  <>
                    <h2 style={{ fontSize: "22px", fontWeight: "700", color: T.text1 }}>{user?.name}</h2>
                    <p style={{ color: T.text2, fontSize: "13px", marginTop: "4px" }}>{user?.email}</p>
                    <p style={{ color: T.text3, fontSize: "12px", marginTop: "8px" }}>Joined Jan 2024</p>
                    {user?.bio && <p style={{ color: T.text2, fontSize: "13px", marginTop: "16px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "10px" }}>{user.bio}</p>}
                    <button onClick={() => setEditing(true)} style={{ marginTop: "20px", padding: "8px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: "rgba(124,58,237,0.2)", color: T.violet, border: `1px solid ${T.border2}`, cursor: "pointer" }}>Edit Profile</button>
                  </>
                ) : (
                  <div style={{ textAlign: "left" }}>
                    <div style={{ marginBottom: "16px" }}><label style={{ fontSize: "12px", color: T.text2, marginBottom: "4px", display: "block", fontWeight: "600" }}>Name</label><input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ width: "100%", padding: "10px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "14px" }} /></div>
                    <div style={{ marginBottom: "16px" }}><label style={{ fontSize: "12px", color: T.text2, marginBottom: "4px", display: "block", fontWeight: "600" }}>Bio</label><textarea value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} rows="4" style={{ width: "100%", padding: "10px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, resize: "vertical", fontSize: "14px" }} placeholder="Tell us about yourself..." /></div>
                    {success && <div style={{ color: T.success, fontSize: "12px", marginBottom: "12px" }}>{success}</div>}
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={handleUpdate} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: T.grad, color: "#fff", border: "none", fontWeight: "600", cursor: "pointer" }}>Save Changes</button>
                      <button onClick={() => setEditing(false)} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: "transparent", border: `1px solid ${T.border}`, color: T.text2, cursor: "pointer" }}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div style={{ animation: "fadeUp 0.6s ease both 0.3s" }}>
            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "20px", color: T.text1 }}>Recent Reviews</h3>
              {savedReviews.length === 0 ? <p style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No reviews yet. Start reviewing code!</p> : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {savedReviews.slice(0, 5).map((review) => (
                    <div key={review.id} style={{ padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: `1px solid ${T.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}>
                        <div><span style={{ fontSize: "11px", color: T.sky, background: "rgba(56,189,248,0.1)", padding: "3px 10px", borderRadius: "4px", fontFamily: T.mono }}>{review.language}</span><span style={{ fontSize: "11px", color: T.text3, marginLeft: "8px" }}>{new Date(review.createdAt).toLocaleDateString()}</span></div>
                      </div>
                      <div style={{ fontSize: "12px", color: T.text2, marginBottom: "8px", lineHeight: "1.6", maxHeight: "80px", overflow: "hidden", textOverflow: "ellipsis" }}>{review.code?.substring(0, 150)}...</div>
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

// --- History Page ---
const HistoryPage = () => {
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem("savedReviews") || "[]";
    const reviews = JSON.parse(saved);
    return reviews.map(r => ({ ...r, type: "review", title: `Code Review - ${r.language}`, description: `Reviewed ${r.lines || 0} lines of code`, createdAt: r.createdAt }));
  });
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = activities.filter(a => (filter === "all" || a.type === filter) && (!searchTerm || a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.language?.toLowerCase().includes(searchTerm.toLowerCase())));

  const getTypeColor = (type) => ({ review: T.sky, visualize: T.violet }[type] || T.text2);

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-0.02em" }}><GradText>Activity History</GradText></h1>
          <p style={{ color: T.text2, fontWeight: "400" }}>Track all your code reviews and visualizations</p>
        </div>
        <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap", animation: "fadeUp 0.6s ease both 0.2s" }}>
          <button onClick={() => setFilter("all")} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === "all" ? T.grad : "rgba(124,58,237,0.1)", color: filter === "all" ? "#fff" : T.text2, border: `1px solid ${filter === "all" ? T.border2 : T.border}`, cursor: "pointer" }}>All</button>
          <button onClick={() => setFilter("review")} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === "review" ? T.grad : "rgba(124,58,237,0.1)", color: filter === "review" ? "#fff" : T.text2, border: `1px solid ${filter === "review" ? T.border2 : T.border}`, cursor: "pointer" }}>Reviews</button>
          <div style={{ flex: 1 }} />
          <input type="text" placeholder="Search history..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ padding: "8px 16px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "13px", width: "250px" }} />
        </div>
        {filtered.length === 0 ? (<div style={{ textAlign: "center", padding: "60px", background: T.bgCard, borderRadius: "16px", border: `1px solid ${T.border}` }}><div style={{ color: T.text3, fontSize: "14px", fontFamily: T.mono }}>No activity yet. Start reviewing or visualizing code!</div></div>) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {filtered.map((activity) => (<div key={activity.id} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "16px", transition: "all 0.2s" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}><div style={{ display: "flex", alignItems: "center", gap: "12px" }}><div style={{ width: "32px", height: "32px", borderRadius: "8px", background: `linear-gradient(135deg,${getTypeColor(activity.type)}22,${getTypeColor(activity.type)}11)`, border: `1px solid ${getTypeColor(activity.type)}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontFamily: T.mono, color: getTypeColor(activity.type), fontWeight: "700" }}>{activity.type?.substring(0, 2).toUpperCase()}</div><div><div style={{ fontWeight: "600", color: T.text1 }}>{activity.title}</div><div style={{ fontSize: "11px", color: T.text3, marginTop: "4px" }}>{new Date(activity.createdAt).toLocaleString()}</div></div></div></div>{activity.description && <div style={{ fontSize: "13px", color: T.text2, marginBottom: "8px" }}>{activity.description}</div>}{activity.language && <div style={{ display: "inline-block", fontSize: "10px", background: "rgba(124,58,237,0.1)", padding: "2px 8px", borderRadius: "4px", color: T.violet, fontFamily: T.mono }}>{activity.language}</div>}</div>))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Visualizer Page ---
const VisualizerPage = () => {
  const [code, setCode] = useState(`// Bubble Sort Visualization\nfunction bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n - 1; i++) {\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j+1]) {\n        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}\n\nconst array = [5, 3, 8, 1, 9];\nconsole.log("Original:", array);\nbubbleSort(array);\nconsole.log("Sorted:", array);`);
  const [lang, setLang] = useState("javascript");
  const [loading, setLoading] = useState(false);
  const [visData, setVisData] = useState(null);
  const [steps, setSteps] = useState([]);
  const [curStep, setCurStep] = useState(0);

  const handleVisualize = async () => {
    if (!code.trim()) return;
    setLoading(true); setVisData(null);
    setTimeout(() => {
      const mockSteps = [
        { step: 1, description: "Initialize array [5, 3, 8, 1, 9]", variables: { arr: [5, 3, 8, 1, 9], i: 0, j: 0 } },
        { step: 2, description: "Compare 5 and 3 → swap", variables: { arr: [3, 5, 8, 1, 9], i: 0, j: 0 } },
        { step: 3, description: "Compare 5 and 8 → no swap", variables: { arr: [3, 5, 8, 1, 9], i: 0, j: 1 } },
        { step: 4, description: "Compare 8 and 1 → swap", variables: { arr: [3, 5, 1, 8, 9], i: 0, j: 2 } },
        { step: 5, description: "Compare 8 and 9 → no swap", variables: { arr: [3, 5, 1, 8, 9], i: 0, j: 3 } },
        { step: 6, description: "Pass 2: Compare 3 and 5 → no swap", variables: { arr: [3, 5, 1, 8, 9], i: 1, j: 0 } },
        { step: 7, description: "Compare 5 and 1 → swap", variables: { arr: [3, 1, 5, 8, 9], i: 1, j: 1 } },
        { step: 8, description: "Pass 3: Compare 3 and 1 → swap", variables: { arr: [1, 3, 5, 8, 9], i: 2, j: 0 } },
        { step: 9, description: "Sorting complete! Array is sorted.", variables: { arr: [1, 3, 5, 8, 9] } }
      ];
      setVisData({ type: "sorting", title: "Bubble Sort Visualization" });
      setSteps(mockSteps);
      setCurStep(0);
      setLoading(false);
    }, 1200);
  };

  const currentStep = steps[curStep];

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      <div style={{ height: "52px", background: "rgba(8,6,20,0.98)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
        <div><span style={{ fontSize: "11px", color: T.text2, fontWeight: "500" }}>Code Visualizer</span></div>
        <div style={{ display: "flex", gap: "10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: "rgba(15,12,35,0.9)", color: T.violet, border: `1px solid ${T.border}`, borderRadius: "6px", padding: "6px 10px", fontSize: "12px", fontFamily: T.mono }}>{LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}</select>
          <button onClick={handleVisualize} disabled={loading} style={{ padding: "8px 20px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none" }}>{loading ? "ANALYZING..." : "VISUALIZE"}</button>
        </div>
      </div>
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ width: "45%", borderRight: `1px solid ${T.border}`, background: "rgba(5,4,15,0.97)", padding: "20px" }}>
          <textarea value={code} onChange={e => setCode(e.target.value)} style={{ width: "100%", height: "100%", background: "transparent", color: T.text1, border: "none", outline: "none", fontFamily: T.mono, fontSize: "12px", resize: "none" }} />
        </div>
        <div style={{ width: "55%", padding: "20px", background: "rgba(4,3,12,0.99)", overflow: "auto" }}>
          {loading && <div style={{ textAlign: "center", padding: "40px" }}><div style={{ width: "34px", height: "34px", border: `2.5px solid ${T.border}`, borderTop: `2.5px solid ${T.violet}`, borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} /><p style={{ marginTop: "16px", color: T.text3 }}>Tracing execution...</p></div>}
          {visData && !loading && (
            <div>
              <h3 style={{ color: T.violet, marginBottom: "16px", fontWeight: "700" }}>{visData.title}</h3>
              {currentStep && (
                <div style={{ background: T.bgCard, borderRadius: "12px", padding: "16px", marginBottom: "20px", border: `1px solid ${T.border2}` }}>
                  <div style={{ color: T.sky, fontSize: "12px", marginBottom: "8px", fontWeight: "600" }}>Step {curStep + 1} of {steps.length}</div>
                  <div style={{ color: T.text1, marginBottom: "12px" }}>{currentStep.description}</div>
                  {currentStep.variables && (
                    <div style={{ marginTop: "12px" }}>
                      <div style={{ color: T.text2, fontSize: "11px", marginBottom: "6px", fontWeight: "600" }}>Variables:</div>
                      <pre style={{ background: "rgba(0,0,0,0.4)", padding: "10px", borderRadius: "8px", fontSize: "11px", fontFamily: T.mono, color: T.success }}>{JSON.stringify(currentStep.variables, null, 2)}</pre>
                    </div>
                  )}
                </div>
              )}
              {steps.length > 0 && (
                <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginTop: "20px", flexWrap: "wrap" }}>
                  <button onClick={() => setCurStep(Math.max(0, curStep - 1))} disabled={curStep === 0} style={{ padding: "6px 14px", borderRadius: "6px", background: "rgba(124,58,237,0.2)", border: `1px solid ${T.border}`, color: curStep === 0 ? T.text3 : T.text1, cursor: curStep === 0 ? "not-allowed" : "pointer", fontWeight: "600" }}>Previous</button>
                  <span style={{ padding: "6px 14px", color: T.text2 }}>{curStep + 1} / {steps.length}</span>
                  <button onClick={() => setCurStep(Math.min(steps.length - 1, curStep + 1))} disabled={curStep === steps.length - 1} style={{ padding: "6px 14px", borderRadius: "6px", background: "rgba(124,58,237,0.2)", border: `1px solid ${T.border}`, color: curStep === steps.length - 1 ? T.text3 : T.text1, cursor: curStep === steps.length - 1 ? "not-allowed" : "pointer", fontWeight: "600" }}>Next</button>
                </div>
              )}
            </div>
          )}
          {!visData && !loading && <div style={{ textAlign: "center", padding: "40px", color: T.text3 }}>Click VISUALIZE to see step-by-step execution</div>}
        </div>
      </div>
    </div>
  );
};

// --- App ---
const App = () => {
  const [page, setPage] = useState(() => { const saved = sessionStorage.getItem("currentPage"); return (saved && PERSISTENT_PAGES.includes(saved)) ? saved : "home"; });
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } });

  const setPageAndPersist = (newPage) => { setPage(newPage); sessionStorage.setItem("currentPage", newPage); };
  const onAuth = (u) => setUser(u);
  const onLogout = () => { localStorage.removeItem("user"); localStorage.removeItem("savedReviews"); sessionStorage.removeItem("currentPage"); setUser(null); setPage("home"); };

  return (<>
    <GlobalStyles />
    <MeshBg />
    <Navbar page={page} setPage={setPageAndPersist} user={user} onLogout={onLogout} />
    {page === "home" && <HomePage setPage={setPageAndPersist} />}
    {page === "login" && <AuthPage type="login" setPage={setPageAndPersist} onAuth={onAuth} />}
    {page === "signup" && <AuthPage type="signup" setPage={setPageAndPersist} onAuth={onAuth} />}
    {page === "review" && <ReviewPage />}
    {page === "visualize" && <VisualizerPage />}
    {page === "profile" && user && <ProfilePage user={user} onAuth={onAuth} />}
    {page === "history" && user && <HistoryPage />}
  </>);
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
export default App;