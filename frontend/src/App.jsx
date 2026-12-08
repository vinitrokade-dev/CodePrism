import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom/client";
import VisualizePage from "./pages/VisualizePage";
import ReviewPage from "./pages/ReviewPage";
import HistoryPage from "./pages/HistoryPage";
import LearnPage from "./pages/LearnPage";
import PracticePage from "./pages/PracticePage";
import GoogleLoginButton from "./components/GoogleLoginButton";
import GoogleButtonBoundary from "./components/GoogleButtonBoundary";
import {
  Search,
  Bell,
  LayoutDashboard,
  Clock,
  User,
  LogOut,
  Heart,
  Zap,
  BarChart2,
  Link2,
  Layers,
  ListOrdered,
  TreePine,
  Share2,
  Users,
  Code2,
  Star,
  Flame,
  Award,
  Target,
  PlayCircle,
  AlertTriangle,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react";

// =========================================================================
// API HELPER
// =========================================================================
const API_BASE_URL = "http://localhost:3000";

const apiCall = async (endpoint, method = "GET", body = null) => {
  const token = localStorage.getItem("cp_token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${API_BASE_URL}${endpoint}`, options);
  const data = await res.json();

  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

// =========================================================================
// THEME CONFIGURATION
// =========================================================================
const THEME = {
  primary: "var(--c-primary)",
  primaryLight: "var(--c-primary-light)",
  bg: "var(--c-bg)",
  white: "var(--c-white)",
  lightGray: "var(--c-light-gray)",
  dark: "var(--c-dark)",
  gray: "var(--c-gray)",
  lightText: "var(--c-light-text)",
  purple: "#7c3aed",
  blue: "#3b82f6",
  pink: "#ec4899",
  green: "#10b981",
  orange: "#f59e0b",
  red: "#ef4444",
  border: "var(--c-border)",
};

// =========================================================================
// GLOBAL STYLES
// =========================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fira+Code:wght@400;500;600&display=swap');

    :root {
      --c-primary: #6366f1;
      --c-primary-light: #818cf8;
      --c-bg: #f9fafb;
      --c-white: #ffffff;
      --c-light-gray: #f3f4f6;
      --c-dark: #1f2937;
      --c-gray: #6b7280;
      --c-light-text: #9ca3af;
      --c-border: #e5e7eb;
    }

    [data-theme="dark"] {
      --c-primary: #818cf8;
      --c-primary-light: #a5b4fc;
      --c-bg: #0f172a;
      --c-white: #1e293b;
      --c-light-gray: #273449;
      --c-dark: #f1f5f9;
      --c-gray: #94a3b8;
      --c-light-text: #64748b;
      --c-border: #334155;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; font-size: 17px; }
    body {
      background: var(--c-bg);
      color: var(--c-dark);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      line-height: 1.65;
      overflow-x: hidden;
      transition: background 0.25s ease, color 0.25s ease;
    }
    h1, h2, h3, h4, h5, h6 { font-weight: 800; line-height: 1.15; }
    button {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      border: none; cursor: pointer; transition: all 0.3s ease; font-weight: 600;
    }
    button:hover { transform: translateY(-2px); }
    button:active { transform: translateY(0); }
    input, textarea, select {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      border: 1px solid ${THEME.border}; outline: none; transition: all 0.3s;
    }
    input:focus, textarea:focus, select:focus {
      border-color: ${THEME.primary}; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideInLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes slideInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .grid-6 { display: grid; grid-template-columns: repeat(6, 1fr); gap: 20px; }
    .grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px; }

    .hero-flex { display: flex; gap: 48px; align-items: center; }
    .hero-left { flex: 1; min-width: 0; }
    .hero-right { flex: 1; display: flex; justify-content: center; min-width: 0; }
    .hero-cta { display: flex; gap: 12px; }

    .navbar-inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
    .navbar-links { display: flex; gap: 24px; }
    .navbar-search {
      background: ${THEME.lightGray}; border-radius: 8px; padding: 8px 14px;
      display: flex; align-items: center; gap: 8px; min-width: 200px;
    }
    .navbar-right { display: flex; gap: 16px; align-items: center; }
    .navbar-hamburger { display: none; }
    .navbar-mobile-panel { display: none; }

    @media (max-width: 1024px) {
      .container { padding: 0 20px; }
      .grid-2 { grid-template-columns: 1fr; gap: 32px; }
      .grid-3 { grid-template-columns: repeat(2, 1fr); }
      .grid-6 { grid-template-columns: repeat(3, 1fr); }
      .grid-5 { grid-template-columns: repeat(2, 1fr); }
      .hero-flex { flex-direction: column-reverse; gap: 32px; text-align: center; }
      .hero-left { max-width: 100%; }
      .hero-left p { margin-left: auto; margin-right: auto; }
      .hero-cta { justify-content: center; flex-wrap: wrap; }
    }

    @media (max-width: 768px) {
      .navbar-search { display: none; }
      .navbar-links { display: none; }
      .navbar-hamburger { display: flex; align-items: center; justify-content: center; }
      .navbar-mobile-panel.open {
        display: flex; flex-direction: column; gap: 4px;
        padding: 16px; border-top: 1px solid ${THEME.border}; background: ${THEME.white};
      }
      h1 { font-size: 32px !important; }
    }

    @media (max-width: 640px) {
      .container { padding: 0 16px; }
      .grid-2, .grid-3, .grid-6, .grid-5 { grid-template-columns: 1fr; }
      h1 { font-size: 28px !important; }
      h2 { font-size: 24px !important; }
    }

    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: ${THEME.lightGray}; }
    ::-webkit-scrollbar-thumb { background: ${THEME.primary}; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: ${THEME.primaryLight}; }
  `}</style>
);

// =========================================================================
// NAVBAR
// =========================================================================
const Avatar = ({ user, size }) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [user?.avatar]);
  if (user?.avatar && !failed) {
    return (
      <img
        src={user.avatar}
        alt={user.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", display: "block" }}
      />
    );
  }
  return <span>{user?.name?.charAt(0).toUpperCase()}</span>;
};
const Navbar = ({ page, setPage, user, onLogout, darkMode, onToggleDarkMode }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", value: "home" },
    { label: "Visualize", value: "visualize" },
    { label: "Learn", value: "learn" },
    { label: "Practice", value: "practice" },
    { label: "AI Review", value: "review" },
    { label: "History", value: "history", auth: true },
    { label: "Dashboard", value: "dashboard", auth: true },
  ];

  const goTo = (val) => {
    setPage(val);
    setMobileOpen(false);
    setUserMenuOpen(false);
  };

  return (
    <nav style={{
      background: THEME.white,
      borderBottom: `1px solid ${THEME.border}`,
      position: "sticky",
      top: 0,
      zIndex: 100,
      padding: "12px 0",
    }}>
      <div className="container navbar-inner">
        <div onClick={() => goTo("home")} style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <img
            src="/src/assets/apple-touch-icon.png"
            alt="CodePrism logo"
            style={{ width: "32px", height: "32px", objectFit: "contain" }}
          />
          <span style={{ fontSize: "18px", fontWeight: "800", color: THEME.dark }}>
            Code<span style={{ color: THEME.primary }}>Prism</span>
          </span>
        </div>

        <div className="navbar-links">
          {navItems.map(item => (
            (!item.auth || user) && (
              <button
                key={item.value}
                onClick={() => goTo(item.value)}
                style={{
                  background: "transparent",
                  color: page === item.value ? THEME.primary : THEME.gray,
                  fontSize: "15px",
                  fontWeight: page === item.value ? "700" : "600",
                  borderBottom: page === item.value ? `3px solid ${THEME.primary}` : "none",
                  paddingBottom: "8px",
                }}
              >
                {item.label}
              </button>
            )
          ))}
        </div>

        <div className="navbar-right">
          <div className="navbar-search">
            <Search size={16} color={THEME.lightText} />
            <input
              type="text"
              placeholder="Search anything..."
              style={{
                background: "transparent",
                border: "none",
                flex: 1,
                color: THEME.dark,
                fontSize: "14px",
              }}
            />
          </div>

          <button
            onClick={onToggleDarkMode}
            aria-label="Toggle dark mode"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: THEME.lightGray,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {darkMode ? <Sun size={18} color={THEME.gray} /> : <Moon size={18} color={THEME.gray} />}
          </button>

          <button style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            background: THEME.lightGray,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Bell size={18} color={THEME.gray} />
          </button>

          {user ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
                  overflow: "hidden",
                  padding: 0,
                  color: THEME.white,
                  fontWeight: "700",
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
               <Avatar user={user} size={40} />
              </button>

              {userMenuOpen && (
                <div style={{
                  position: "absolute",
                  top: "50px",
                  right: 0,
                  background: THEME.white,
                  border: `1px solid ${THEME.border}`,
                  borderRadius: "12px",
                  minWidth: "200px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  zIndex: 200,
                }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${THEME.border}` }}>
                    <div style={{ fontWeight: "700", color: THEME.dark, fontSize: "15px" }}>{user.name}</div>
                    <div style={{ color: THEME.gray, fontSize: "13px" }}>{user.email}</div>
                  </div>
                  <button
                    onClick={() => goTo("dashboard")}
                    style={{
                      width: "100%",
                      padding: "10px 16px",
                      textAlign: "left",
                      background: "transparent",
                      color: THEME.dark,
                      fontSize: "14px",
                      borderBottom: `1px solid ${THEME.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <LayoutDashboard size={15} /> Dashboard
                  </button>
                  <button
                    onClick={() => goTo("history")}
                    style={{
                      width: "100%",
                      padding: "10px 16px",
                      textAlign: "left",
                      background: "transparent",
                      color: THEME.dark,
                      fontSize: "14px",
                      borderBottom: `1px solid ${THEME.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Clock size={15} /> History
                  </button>
                  <button
                    onClick={onLogout}
                    style={{
                      width: "100%",
                      padding: "10px 16px",
                      textAlign: "left",
                      background: "transparent",
                      color: THEME.red,
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => goTo("login")}
              style={{
                background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
                color: THEME.white,
                padding: "10px 22px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "700",
              }}
            >
              Login
            </button>
          )}

          <button
            className="navbar-hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: THEME.lightGray,
            }}
            aria-label="Toggle menu"
          >
            <div style={{ width: 18, height: 2, background: THEME.dark, position: "relative" }}>
              <div style={{ position: "absolute", top: -6, left: 0, width: 18, height: 2, background: THEME.dark }} />
              <div style={{ position: "absolute", top: 6, left: 0, width: 18, height: 2, background: THEME.dark }} />
            </div>
          </button>
        </div>
      </div>

      <div className={`navbar-mobile-panel ${mobileOpen ? "open" : ""}`}>
        {navItems.map(item => (
          (!item.auth || user) && (
            <button
              key={item.value}
              onClick={() => goTo(item.value)}
              style={{
                background: "transparent",
                textAlign: "left",
                padding: "12px 8px",
                color: page === item.value ? THEME.primary : THEME.dark,
                fontSize: "16px",
                fontWeight: "600",
                borderBottom: `1px solid ${THEME.border}`,
              }}
            >
              {item.label}
            </button>
          )
        ))}
      </div>
    </nav>
  );
};

// =========================================================================
// HOME PAGE
// =========================================================================
const HomePage = ({ setPage, onSelectTopic,user }) => {
  const dataStructures = [
    { key: "arrays", Icon: BarChart2, name: "Arrays", desc: "Linear collection of elements stored in contiguous memory.", color: THEME.purple },
    { key: "linked_lists", Icon: Link2, name: "Linked Lists", desc: "Elements connected in a sequence.", color: THEME.green },
    { key: "stacks", Icon: Layers, name: "Stacks", desc: "LIFO principle – Last In, First Out.", color: THEME.primary },
    { key: "queues", Icon: ListOrdered, name: "Queues", desc: "FIFO principle – First In, First Out.", color: THEME.orange },
    { key: "trees", Icon: TreePine, name: "Trees", desc: "Hierarchical structure with a root node.", color: THEME.green },
    { key: "graphs", Icon: Share2, name: "Graphs", desc: "Non-linear structure of nodes and edges.", color: THEME.blue },
  ];

  const stats = [
    { Icon: Users, value: "10K+", label: "Active Developers" },
    { Icon: Code2, value: "50+", label: "Visualizers" },
    { Icon: Star, value: "25K+", label: "Code Reviews" },
    { Icon: Flame, value: "120K+", label: "Problems Solved" },
    { Icon: Award, value: "200+", label: "Badges Earned" },
  ];

  return (
    <div>
      <section style={{ background: THEME.white, padding: "60px 0 40px", borderBottom: `1px solid ${THEME.border}` }}>
        <div className="container">
          <div className="hero-flex">
            <div className="hero-left" style={{ animation: "slideInLeft 0.6s ease" }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                background: "rgba(239,68,68,0.1)",
                borderRadius: "20px",
                marginBottom: "20px",
              }}>
                <Heart size={13} color={THEME.red} fill={THEME.red} />
                <span style={{ color: THEME.red, fontSize: "13px", fontWeight: "700" }}>Built for developers. Loved by learners.</span>
              </div>

              <h1 style={{ fontSize: "52px", fontWeight: "800", marginBottom: "16px", lineHeight: "1.1" }}>
                <span style={{ color: THEME.primary }}>Visualize.</span>
                <br />
                <span style={{ color: THEME.primary }}>Understand.</span>
                <br />
                Code Better.
              </h1>

              <p style={{
                color: THEME.gray,
                fontSize: "16px",
                lineHeight: "1.8",
                marginBottom: "32px",
                maxWidth: "420px",
              }}>
                Interactive data structure visualizers, AI code reviews, and progress tracking — all in one place.
              </p>

              <div className="hero-cta">
                <button
                  onClick={() => setPage("visualize")}
                  style={{
                    background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
                    color: THEME.white,
                    padding: "14px 28px",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: "700",
                    boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Start Visualizing <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => setPage("review")}
                  style={{
                    background: THEME.white,
                    color: THEME.primary,
                    padding: "14px 28px",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: "700",
                    border: `1px solid ${THEME.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  AI Code Review <Zap size={16} />
                </button>
              </div>
            </div>

            <div className="hero-right" style={{ animation: "slideInRight 0.6s ease" }}>
              <div style={{ animation: "float 3s ease-in-out infinite", maxWidth: "420px", width: "100%" }}>
                <img
                  src="/src/assets/codeprism_1408x1008-removebg-preview.png"
                  alt="Developer working at laptop"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "38px", fontWeight: "800", marginBottom: "12px", color: THEME.dark }}>Explore Data Structures</h2>
            <p style={{ color: THEME.gray, fontSize: "16px" }}>Master arrays, linked lists, stacks, queues, trees, and graphs</p>
          </div>

          <div className="grid-6">
            {dataStructures.map((ds, i) => (
              <div
                key={i}
                onClick={() => onSelectTopic(ds.key)}
                style={{
                  background: THEME.white,
                  padding: "24px 20px",
                  borderRadius: "12px",
                  border: `1px solid ${THEME.border}`,
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  animation: `slideUp ${0.4 + i * 0.08}s ease both`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 12px 32px rgba(99,102,241,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
                  <ds.Icon size={30} color={ds.color} strokeWidth={1.75} />
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "6px", color: ds.color }}>{ds.name}</h3>
                <p style={{ fontSize: "13px", color: THEME.gray, lineHeight: "1.6" }}>{ds.desc}</p>
                <div style={{ marginTop: "12px", display: "flex", justifyContent: "center" }}>
                  <ArrowRight size={14} color={THEME.gray} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{
        background: THEME.white,
        padding: "60px 0",
        borderTop: `1px solid ${THEME.border}`,
        borderBottom: `1px solid ${THEME.border}`,
      }}>
        <div className="container">
          <div className="grid-5">
            {stats.map((stat, i) => (
              <div
                key={i}
                style={{
                  textAlign: "center",
                  animation: `slideUp ${0.4 + i * 0.08}s ease both`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
                  <stat.Icon size={26} color={THEME.primary} strokeWidth={1.75} />
                </div>
                <div style={{
                  fontSize: "22px",
                  fontWeight: "800",
                  color: THEME.primary,
                  marginBottom: "4px",
                }}>{stat.value}</div>
                <div style={{ fontSize: "14px", color: THEME.gray }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "38px", fontWeight: "800", marginBottom: "16px", color: THEME.dark }}>Ready to master DSA?</h2>
          <p style={{ color: THEME.gray, marginBottom: "32px", fontSize: "16px", maxWidth: "500px", margin: "0 auto 32px" }}>
            Join thousands of developers mastering data structures and algorithms through interactive visualizations.
          </p>
          <button
            onClick={() => setPage(user ? "dashboard":"login")}
            style={{
              background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
              color: THEME.white,
              padding: "16px 40px",
              borderRadius: "8px",
              fontWeight: "700",
              fontSize: "16px",
              boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {user ? "Go to Dashboard" : "Get Started Free"} <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <footer style={{
        background: THEME.white,
        borderTop: `1px solid ${THEME.border}`,
        padding: "24px 0",
        textAlign: "center",
        color: THEME.gray,
        fontSize: "14px",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
          © 2026 CodePrism. Built with <Heart size={13} color={THEME.red} fill={THEME.red} /> for developers.
        </div>
      </footer>
    </div>
  );
};

// =========================================================================
// AUTH PAGES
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

    setLoading(true);
    setError("");

    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/signup";
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };

      const data = await apiCall(endpoint, "POST", payload);

      localStorage.setItem("cp_token", data.token);
      localStorage.setItem("cp_current_user", JSON.stringify(data.user));
      onAuth(data.user);
      setPage("home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 60px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      background: THEME.bg,
    }}>
      <div style={{
        width: "100%",
        maxWidth: "400px",
        background: THEME.white,
        padding: "40px",
        borderRadius: "12px",
        border: `1px solid ${THEME.border}`,
        boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        animation: "slideUp 0.6s ease",
      }}>
        <h2 style={{
          fontSize: "26px",
          fontWeight: "800",
          marginBottom: "8px",
          textAlign: "center",
          color: THEME.dark,
        }}>
          {isLogin ? "Welcome back" : "Create account"}
        </h2>
        <p style={{
          color: THEME.gray,
          fontSize: "15px",
          textAlign: "center",
          marginBottom: "32px",
        }}>
          {isLogin ? "Sign in to your account" : "Start mastering DSA today"}
        </p>

        {!isLogin && (
          <>
            <label style={{
              fontSize: "13px",
              fontWeight: "700",
              color: THEME.dark,
              display: "block",
              marginBottom: "6px",
            }}>NAME</label>
            <input
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "8px",
                border: `1px solid ${THEME.border}`,
                background: THEME.lightGray,
                color: THEME.dark,
                fontSize: "15px",
                marginBottom: "16px",
              }}
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </>
        )}

        <label style={{
          fontSize: "13px",
          fontWeight: "700",
          color: THEME.dark,
          display: "block",
          marginBottom: "6px",
        }}>EMAIL</label>
        <input
          style={{
            width: "100%",
            padding: "12px 14px",
            borderRadius: "8px",
            border: `1px solid ${THEME.border}`,
            background: THEME.lightGray,
            color: THEME.dark,
            fontSize: "15px",
            marginBottom: "16px",
          }}
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label style={{
          fontSize: "13px",
          fontWeight: "700",
          color: THEME.dark,
          display: "block",
          marginBottom: "6px",
        }}>PASSWORD</label>
        <input
          style={{
            width: "100%",
            padding: "12px 14px",
            borderRadius: "8px",
            border: `1px solid ${THEME.border}`,
            background: THEME.lightGray,
            color: THEME.dark,
            fontSize: "15px",
            marginBottom: "20px",
          }}
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)",
            color: THEME.red,
            padding: "10px 12px",
            borderRadius: "6px",
            fontSize: "13px",
            marginBottom: "16px",
            border: `1px solid rgba(239,68,68,0.2)`,
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}>
            <AlertTriangle size={14} /> {error}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            background: loading ? "rgba(99,102,241,0.6)" : `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
            color: THEME.white,
            border: "none",
            borderRadius: "8px",
            fontWeight: "700",
            fontSize: "15px",
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: "16px",
            boxShadow: "0 4px 12px rgba(99,102,241,0.2)",
          }}
        >
          {loading ? "Processing..." : isLogin ? "Sign in" : "Create account"}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "16px 0" }}>
          <div style={{ flex: 1, height: "1px", background: THEME.border }} />
          <span style={{ color: THEME.gray, fontSize: "13px" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: THEME.border }} />
        </div>

        <GoogleButtonBoundary>
          <GoogleLoginButton
            onAuth={onAuth}
            setPage={setPage}
            setError={setError}
          />
        </GoogleButtonBoundary>

        <p style={{
          fontSize: "14px",
          color: THEME.gray,
          textAlign: "center",
          marginTop: "20px",
        }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span
            onClick={() => setPage(isLogin ? "signup" : "login")}
            style={{
              color: THEME.primary,
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            {isLogin ? "Sign up" : "Log in"}
          </span>
        </p>
      </div>
    </div>
  );
};

// =========================================================================
// DASHBOARD PAGE — profile view (editable) + activity stats. No streak.
// =========================================================================
const DashboardPage = ({ user, setUser }) => {
  const [stats, setStats] = useState({ reviews: 0, visualizations: 0 });
  const [loadingStats, setLoadingStats] = useState(true);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [form, setForm] = useState({
    name: user?.name || "",
    username: user?.username || "",
    email: user?.email || "",
    bio: user?.bio || "",
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apiCall("/profile", "GET");
        setStats({
          reviews: data.stats?.reviews || 0,
          visualizations: data.stats?.visualizations || 0,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats:", err);
      } finally {
        setLoadingStats(false);
      }
    };
    if (user) fetchStats();
  }, [user]);

  const startEditing = () => {
    setForm({
      name: user?.name || "",
      username: user?.username || "",
      email: user?.email || "",
      bio: user?.bio || "",
    });
    setSaveError("");
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setSaveError("");
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      setSaveError("Name can't be empty");
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      const data = await apiCall("/profile/update", "PUT", {
        name: form.name,
        username: form.username,
        bio: form.bio,
      });

      const updatedUser = { ...user, ...data.user };
      setUser?.(updatedUser);
      localStorage.setItem("cp_current_user", JSON.stringify(updatedUser));

      setEditing(false);
    } catch (err) {
      setSaveError(err.message || "Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 60px)", padding: "60px 24px", background: THEME.bg }}>
      <div className="container" style={{ maxWidth: "900px", margin: "0 auto" }}>

        <div style={{
          background: THEME.white,
          borderRadius: "16px",
          border: `1px solid ${THEME.border}`,
          padding: "32px",
          marginBottom: "32px",
        }}>
          <div style={{ display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap" }}>

            <div style={{
              width: "88px",
              height: "88px",
              borderRadius: "50%",
              background: user?.avatar
                ? `url(${user.avatar}) center/cover`
                : `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
              color: THEME.white,
              overflow:"hidden",
              fontSize: "34px",
              fontWeight: "800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <Avatar user={user} size={88} />
            </div>

            <div style={{ flex: 1, minWidth: "260px" }}>
              {!editing ? (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <h1 style={{ fontSize: "26px", fontWeight: "800", color: THEME.dark }}>
                      {user?.name}
                    </h1>
                    {user?.username && (
                      <span style={{ color: THEME.gray, fontSize: "15px" }}>
                        @{user.username}
                      </span>
                    )}
                  </div>

                  <div style={{ color: THEME.gray, fontSize: "14px", marginTop: "6px" }}>
                    {user?.email}
                  </div>

                  {user?.bio ? (
                    <p style={{ color: THEME.dark, fontSize: "15px", marginTop: "14px", lineHeight: "1.6" }}>
                      {user.bio}
                    </p>
                  ) : (
                    <p style={{ color: THEME.lightText, fontSize: "14px", marginTop: "14px", fontStyle: "italic" }}>
                      No bio added yet.
                    </p>
                  )}

                  <button
                    onClick={startEditing}
                    style={{
                      marginTop: "18px",
                      background: THEME.lightGray,
                      color: THEME.dark,
                      padding: "9px 18px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <User size={14} /> Edit Profile
                  </button>
                </>
              ) : (
                <>
                  <label style={{ fontSize: "13px", fontWeight: "700", color: THEME.dark, display: "block", marginBottom: "6px" }}>
                    NAME
                  </label>
                  <input
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: `1px solid ${THEME.border}`,
                      background: THEME.lightGray,
                      color: THEME.dark,
                      fontSize: "15px",
                      marginBottom: "14px",
                    }}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                  />

                  <label style={{ fontSize: "13px", fontWeight: "700", color: THEME.dark, display: "block", marginBottom: "6px" }}>
                    USERNAME
                  </label>
                  <input
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: `1px solid ${THEME.border}`,
                      background: THEME.lightGray,
                      color: THEME.dark,
                      fontSize: "15px",
                      marginBottom: "14px",
                    }}
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    placeholder="e.g. vinit_dev"
                  />

                  <label style={{ fontSize: "13px", fontWeight: "700", color: THEME.dark, display: "block", marginBottom: "6px" }}>
                    EMAIL
                  </label>
                  <input
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: `1px solid ${THEME.border}`,
                      background: THEME.lightGray,
                      color: THEME.lightText,
                      fontSize: "15px",
                      marginBottom: "14px",
                      cursor: "not-allowed",
                    }}
                    value={form.email}
                    disabled
                    title="Email can't be changed"
                  />

                  <label style={{ fontSize: "13px", fontWeight: "700", color: THEME.dark, display: "block", marginBottom: "6px" }}>
                    BIO
                  </label>
                  <textarea
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: `1px solid ${THEME.border}`,
                      background: THEME.lightGray,
                      color: THEME.dark,
                      fontSize: "15px",
                      marginBottom: "14px",
                      minHeight: "70px",
                      resize: "vertical",
                    }}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    placeholder="A short line about yourself"
                  />

                  {saveError && (
                    <div style={{
                      background: "rgba(239,68,68,0.1)",
                      color: THEME.red,
                      padding: "8px 12px",
                      borderRadius: "6px",
                      fontSize: "13px",
                      marginBottom: "14px",
                    }}>
                      {saveError}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      style={{
                        background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
                        color: THEME.white,
                        padding: "9px 20px",
                        borderRadius: "8px",
                        fontSize: "14px",
                        fontWeight: "700",
                        cursor: saving ? "not-allowed" : "pointer",
                        opacity: saving ? 0.7 : 1,
                      }}
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      onClick={cancelEditing}
                      disabled={saving}
                      style={{
                        background: THEME.lightGray,
                        color: THEME.dark,
                        padding: "9px 20px",
                        borderRadius: "8px",
                        fontSize: "14px",
                        fontWeight: "700",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: "18px", fontWeight: "800", color: THEME.dark, marginBottom: "16px" }}>
          Activity
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
          <div style={{
            background: THEME.white,
            padding: "28px",
            borderRadius: "12px",
            border: `1px solid ${THEME.border}`,
            textAlign: "center",
          }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
              <Zap size={26} color={THEME.primary} strokeWidth={1.75} />
            </div>
            <div style={{ color: THEME.gray, fontSize: "13px", marginBottom: "6px", fontWeight: "700" }}>
              CODE REVIEWS
            </div>
            <div style={{ fontSize: "26px", fontWeight: "800", color: THEME.primary }}>
              {loadingStats ? "—" : stats.reviews}
            </div>
          </div>

          <div style={{
            background: THEME.white,
            padding: "28px",
            borderRadius: "12px",
            border: `1px solid ${THEME.border}`,
            textAlign: "center",
          }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
              <PlayCircle size={26} color={THEME.primary} strokeWidth={1.75} />
            </div>
            <div style={{ color: THEME.gray, fontSize: "13px", marginBottom: "6px", fontWeight: "700" }}>
              CODE VISUALIZATIONS
            </div>
            <div style={{ fontSize: "26px", fontWeight: "800", color: THEME.primary }}>
              {loadingStats ? "—" : stats.visualizations}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// MAIN APP
// =========================================================================
const App = () => {
  const [page, setPage] = useState(() => sessionStorage.getItem("cp_current_page") || "home");
  const [learnTopic, setLearnTopic] = useState(null);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("cp_dark_mode") === "true");

  useEffect(() => {
    sessionStorage.setItem("cp_current_page", page);
  }, [page]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("cp_dark_mode", darkMode ? "true" : "false");
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((d) => !d);

  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("cp_current_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const onAuth = (u) => setUser(u);
  const onLogout = () => {
    localStorage.removeItem("cp_token");
    localStorage.removeItem("cp_current_user");
    setUser(null);
    setPage("home");
  };

  return (
    <>
      <GlobalStyles />
      <Navbar page={page} setPage={setPage} user={user} onLogout={onLogout} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
      {page === "home" && <HomePage setPage={setPage} user={user} onSelectTopic={(key) => { setLearnTopic(key); setPage("learn"); }} />}
      {page === "login" && <AuthPage type="login" setPage={setPage} onAuth={onAuth} />}
      {page === "login" && <AuthPage type="login" setPage={setPage} onAuth={onAuth} />}
      {page === "signup" && <AuthPage type="signup" setPage={setPage} onAuth={onAuth} />}
      {page === "review" && <ReviewPage user={user} setPage={setPage} />}
      {page === "history" && user && <HistoryPage />}
      {page === "visualize" && <VisualizePage user={user} setPage={setPage} />}
      {page === "learn" && <LearnPage topic={learnTopic} setPage={setPage} setLearnTopic={setLearnTopic} />}
      {page === "practice" && <PracticePage setPage={setPage} />}
      {page === "dashboard" && user && <DashboardPage user={user} setUser={setUser} />}
    </>
  );
};

export default App;