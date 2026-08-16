import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom/client";
import VisualizePage from "./pages/VisualizePage";
import ReviewPage from "./pages/ReviewPage";
import GoogleLoginButton from "./components/GoogleLoginButton";
import {
  Search,
  Bell,
  LayoutDashboard,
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
} from "lucide-react";

// =========================================================================
// THEME CONFIGURATION
// =========================================================================
const THEME = {
  // Primary Colors
  primary: "#6366f1",        // Indigo/Purple
  primaryLight: "#818cf8",   // Light indigo

  // Background Colors
  bg: "#f9fafb",            // Light gray background
  white: "#ffffff",         // Pure white
  lightGray: "#f3f4f6",     // Very light gray

  // Text Colors
  dark: "#1f2937",          // Dark gray/black text
  gray: "#6b7280",          // Medium gray
  lightText: "#9ca3af",     // Light gray text

  // Accents
  purple: "#7c3aed",
  blue: "#3b82f6",
  pink: "#ec4899",
  green: "#10b981",
  orange: "#f59e0b",
  red: "#ef4444",

  // Borders
  border: "#e5e7eb",
};

// =========================================================================
// GLOBAL STYLES
// =========================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500;600&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
    body {
      background: ${THEME.bg};
      color: ${THEME.dark};
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      line-height: 1.6;
      overflow-x: hidden;
    }
    h1, h2, h3, h4, h5, h6 { font-weight: 800; line-height: 1.1; }
    button {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      border: none; cursor: pointer; transition: all 0.3s ease; font-weight: 600;
    }
    button:hover { transform: translateY(-2px); }
    button:active { transform: translateY(0); }
    input, textarea, select {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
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

    .container { max-width: 1440px; margin: 0 auto; padding: 0 40px; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .grid-6 { display: grid; grid-template-columns: repeat(6, 1fr); gap: 20px; }
    .grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px; }

    /* Hero — stacks on tablets/phones instead of squeezing side by side */
    .hero-flex { display: flex; gap: 48px; align-items: center; }
    .hero-left { flex: 1; min-width: 0; }
    .hero-right { flex: 1; display: flex; justify-content: center; min-width: 0; }
    .hero-cta { display: flex; gap: 12px; }

    /* Navbar */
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
      .container { padding: 0 24px; }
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
const Navbar = ({ page, setPage, user, onLogout }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", value: "home" },
    { label: "Visualize", value: "visualize" },
    { label: "Learn", value: "learn" },
    { label: "Practice", value: "practice" },
    { label: "AI Review", value: "review" },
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
        {/* Logo — drop your own logo file (e.g. apple-touch-icon.png) into /public and reference it below */}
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

        {/* Desktop Navigation */}
        <div className="navbar-links">
          {navItems.map(item => (
            (!item.auth || user) && (
              <button
                key={item.value}
                onClick={() => goTo(item.value)}
                style={{
                  background: "transparent",
                  color: page === item.value ? THEME.primary : THEME.gray,
                  fontSize: "14px",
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

        {/* Right Section */}
        <div className="navbar-right">
          {/* Search */}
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
                fontSize: "13px",
              }}
            />
          </div>

          {/* Notification */}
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

          {/* User Menu — shows avatar dropdown when logged in, a single Login button otherwise */}
          {user ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
                  color: THEME.white,
                  fontWeight: "700",
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {user.name?.charAt(0).toUpperCase()}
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
                    <div style={{ fontWeight: "700", color: THEME.dark, fontSize: "14px" }}>{user.name}</div>
                    <div style={{ color: THEME.gray, fontSize: "12px" }}>{user.email}</div>
                  </div>
                  <button
                    onClick={() => goTo("dashboard")}
                    style={{
                      width: "100%",
                      padding: "10px 16px",
                      textAlign: "left",
                      background: "transparent",
                      color: THEME.dark,
                      fontSize: "13px",
                      borderBottom: `1px solid ${THEME.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <LayoutDashboard size={15} /> Dashboard
                  </button>
                  <button
                    onClick={() => goTo("profile")}
                    style={{
                      width: "100%",
                      padding: "10px 16px",
                      textAlign: "left",
                      background: "transparent",
                      color: THEME.dark,
                      fontSize: "13px",
                      borderBottom: `1px solid ${THEME.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <User size={15} /> Profile
                  </button>
                  <button
                    onClick={onLogout}
                    style={{
                      width: "100%",
                      padding: "10px 16px",
                      textAlign: "left",
                      background: "transparent",
                      color: THEME.red,
                      fontSize: "13px",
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
                fontSize: "13px",
                fontWeight: "700",
              }}
            >
              Login
            </button>
          )}

          {/* Mobile hamburger — only visible below 768px */}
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

      {/* Mobile dropdown panel */}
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
                fontSize: "15px",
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
const HomePage = ({ setPage }) => {
  const dataStructures = [
    { Icon: BarChart2, name: "Arrays", desc: "Linear collection of elements stored in contiguous memory.", color: THEME.purple },
    { Icon: Link2, name: "Linked Lists", desc: "Elements connected in a sequence.", color: THEME.green },
    { Icon: Layers, name: "Stacks", desc: "LIFO principle – Last In, First Out.", color: THEME.primary },
    { Icon: ListOrdered, name: "Queues", desc: "FIFO principle – First In, First Out.", color: THEME.orange },
    { Icon: TreePine, name: "Trees", desc: "Hierarchical structure with a root node.", color: THEME.green },
    { Icon: Share2, name: "Graphs", desc: "Non-linear structure of nodes and edges.", color: THEME.blue },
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
      {/* Hero Section */}
      <section style={{ background: THEME.white, padding: "60px 0 40px", borderBottom: `1px solid ${THEME.border}` }}>
        <div className="container">
          <div className="hero-flex">
            {/* Left Content */}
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
                <span style={{ color: THEME.red, fontSize: "12px", fontWeight: "700" }}>Built for developers. Loved by learners.</span>
              </div>

              <h1 style={{ fontSize: "48px", fontWeight: "800", marginBottom: "16px", lineHeight: "1.1" }}>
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
                    fontSize: "15px",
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
                    fontSize: "15px",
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

            {/* Right Illustration — drop your own hero art (e.g. hero-dev.png) into /public and reference it below */}
            <div className="hero-right" style={{ animation: "slideInRight 0.6s ease" }}>
              <div style={{ animation: "float 3s ease-in-out infinite", maxWidth: "420px", width: "100%" }}>
                <img
                  src="/src/assets/hero-dev.png"
                  alt="Developer working at laptop"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Structures Section */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "12px", color: THEME.dark }}>Explore Data Structures</h2>
            <p style={{ color: THEME.gray, fontSize: "15px" }}>Master arrays, linked lists, stacks, queues, trees, and graphs</p>
          </div>

          <div className="grid-6">
            {dataStructures.map((ds, i) => (
              <div
                key={i}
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
                <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "6px", color: ds.color }}>{ds.name}</h3>
                <p style={{ fontSize: "12px", color: THEME.gray, lineHeight: "1.6" }}>{ds.desc}</p>
                <div style={{ marginTop: "12px", display: "flex", justifyContent: "center" }}>
                  <ArrowRight size={14} color={THEME.gray} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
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
                <div style={{ fontSize: "13px", color: THEME.gray }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "80px 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "16px", color: THEME.dark }}>Ready to master DSA?</h2>
          <p style={{ color: THEME.gray, marginBottom: "32px", fontSize: "16px", maxWidth: "500px", margin: "0 auto 32px" }}>
            Join thousands of developers mastering data structures and algorithms through interactive visualizations.
          </p>
          <button
            onClick={() => setPage("login")}
            style={{
              background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
              color: THEME.white,
              padding: "16px 40px",
              borderRadius: "8px",
              fontWeight: "700",
              fontSize: "15px",
              boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Get Started Free <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: THEME.white,
        borderTop: `1px solid ${THEME.border}`,
        padding: "24px 0",
        textAlign: "center",
        color: THEME.gray,
        fontSize: "13px",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
          © 2026 CodePrism. Built with <Heart size={13} color={THEME.red} fill={THEME.red} /> for developers.
        </div>
      </footer>
    </div>
  );
};

// =========================================================================
// AUTH PAGES  (Google Sign-In wired in below the submit button)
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

      const res = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Auth failed");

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
          fontSize: "24px",
          fontWeight: "800",
          marginBottom: "8px",
          textAlign: "center",
          color: THEME.dark,
        }}>
          {isLogin ? "Welcome back" : "Create account"}
        </h2>
        <p style={{
          color: THEME.gray,
          fontSize: "14px",
          textAlign: "center",
          marginBottom: "32px",
        }}>
          {isLogin ? "Sign in to your account" : "Start mastering DSA today"}
        </p>

        {!isLogin && (
          <>
            <label style={{
              fontSize: "12px",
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
                fontSize: "14px",
                marginBottom: "16px",
              }}
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </>
        )}

        <label style={{
          fontSize: "12px",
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
            fontSize: "14px",
            marginBottom: "16px",
          }}
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label style={{
          fontSize: "12px",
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
            fontSize: "14px",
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
            fontSize: "12px",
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
            fontSize: "14px",
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: "16px",
            boxShadow: "0 4px 12px rgba(99,102,241,0.2)",
          }}
        >
          {loading ? "Processing..." : isLogin ? "Sign in" : "Create account"}
        </button>

        {/* --- Google Sign-In --- */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "16px 0" }}>
          <div style={{ flex: 1, height: "1px", background: THEME.border }} />
          <span style={{ color: THEME.gray, fontSize: "12px" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: THEME.border }} />
        </div>

        <GoogleLoginButton
          onAuth={onAuth}
          setPage={setPage}
          setError={setError}
        />
        {/* --- End Google Sign-In --- */}

        <p style={{
          fontSize: "13px",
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
// OTHER PAGES
// =========================================================================
const DashboardPage = ({ user }) => (
  <div style={{ minHeight: "calc(100vh - 60px)", padding: "60px 24px", background: THEME.bg }}>
    <div className="container">
      <h1 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "32px", color: THEME.dark }}>Dashboard</h1>
      <div className="grid-3">
        {[
          { Icon: BarChart2, title: "Code Reviews", value: "24" },
          { Icon: Target, title: "Problems Solved", value: "156" },
          { Icon: Flame, title: "Current Streak", value: "12 days" },
        ].map((card, i) => (
          <div
            key={i}
            style={{
              background: THEME.white,
              padding: "32px",
              borderRadius: "12px",
              border: `1px solid ${THEME.border}`,
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
              <card.Icon size={30} color={THEME.primary} strokeWidth={1.75} />
            </div>
            <div style={{ color: THEME.gray, fontSize: "12px", marginBottom: "8px", fontWeight: "700" }}>{card.title}</div>
            <div style={{ fontSize: "28px", fontWeight: "800", color: THEME.primary }}>{card.value}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ProfilePage = ({ user }) => (
  <div style={{ minHeight: "calc(100vh - 60px)", padding: "60px 24px", background: THEME.bg }}>
    <div className="container" style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "32px", color: THEME.dark }}>Profile</h1>
      {user && (
        <div style={{
          background: THEME.white,
          padding: "32px",
          borderRadius: "12px",
          border: `1px solid ${THEME.border}`,
        }}>
          <div style={{ marginBottom: "24px" }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.blue})`,
              color: THEME.white,
              fontSize: "32px",
              fontWeight: "800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
            }}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ color: THEME.gray, fontSize: "12px", fontWeight: "700", marginBottom: "4px" }}>NAME</div>
              <div style={{ fontSize: "18px", fontWeight: "700", color: THEME.dark }}>{user.name}</div>
            </div>
          </div>
          <div>
            <div style={{ color: THEME.gray, fontSize: "12px", fontWeight: "700", marginBottom: "4px" }}>EMAIL</div>
            <div style={{ fontSize: "16px", color: THEME.dark }}>{user.email}</div>
          </div>
        </div>
      )}
    </div>
  </div>
);

// =========================================================================
// MAIN APP
// =========================================================================
const App = () => {
  const [page, setPage] = useState("home");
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
      <Navbar page={page} setPage={setPage} user={user} onLogout={onLogout} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "login" && <AuthPage type="login" setPage={setPage} onAuth={onAuth} />}
      {page === "signup" && <AuthPage type="signup" setPage={setPage} onAuth={onAuth} />}
      {page === "review" && <ReviewPage user={user} setPage={setPage} />}
      {page === "visualize" && <VisualizePage user={user} setPage={setPage} />}
      {page === "dashboard" && user && <DashboardPage user={user} />}
      {page === "profile" && user && <ProfilePage user={user} />}
    </>
  );
};

export default App;