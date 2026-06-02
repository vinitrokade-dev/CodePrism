import { useState, useRef, useEffect, useCallback } from "react";

const T = {
  bg: "#05050f", bgCard: "rgba(12,10,30,0.85)", bgInput: "rgba(15,12,35,0.9)",
  border: "rgba(120,80,255,0.18)", border2: "rgba(120,80,255,0.38)",
  purple: "#7c3aed", violet: "#a855f7", blue: "#3b82f6", sky: "#38bdf8",
  text1: "#ede9fe", text2: "#a78bfa", text3: "#4c3d7a",
  mono: "'Fira Code','JetBrains Mono',monospace", sans: "'Outfit','Space Grotesk',sans-serif",
  grad: "linear-gradient(135deg,#6d28d9,#3b82f6)", gradText: "linear-gradient(90deg,#a78bfa,#38bdf8)",
  success: "#20d9a0", danger: "#f87171", warn: "#f59e0b",
};

const API = "http://localhost:3000";
const LANGUAGES = ["javascript","python","typescript","java","html","css","cpp","sql","bash","json"];
const EXT_MAP = { javascript:"js",typescript:"ts",python:"py",cpp:"cpp",java:"java",html:"html",css:"css",sql:"sql",bash:"sh",json:"json" };

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:#05050f;color:#ede9fe;font-family:'Outfit',sans-serif;overflow-x:hidden;}
  ::-webkit-scrollbar{width:5px;} ::-webkit-scrollbar-thumb{background:#7c3aed;border-radius:4px;}
  @keyframes spin{to{transform:rotate(360deg);}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.4;}}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
  @keyframes orb{0%,100%{transform:translate(0,0);}33%{transform:translate(30px,-20px);}66%{transform:translate(-20px,15px);}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
  @keyframes floatA{0%,100%{transform:translateY(0) rotate(-2deg);}50%{transform:translateY(-16px) rotate(-2deg);}}
  @keyframes floatB{0%,100%{transform:translateY(0) rotate(2deg);}50%{transform:translateY(-12px) rotate(2deg);}}
  @keyframes shimmer{0%,100%{opacity:0.6;}50%{opacity:1;}}
  @keyframes borderGlow{0%,100%{box-shadow:0 0 20px rgba(124,58,237,0.25),0 32px 64px rgba(0,0,0,0.6);}50%{box-shadow:0 0 40px rgba(168,85,247,0.4),0 32px 64px rgba(0,0,0,0.6);}}
  input,textarea,select{font-family:inherit;outline:none;}
  button{cursor:pointer;font-family:inherit;}
  .vis-node-active{animation:nodeGlow 0.4s ease;}
  @keyframes nodeGlow{0%{filter:brightness(2);}100%{filter:brightness(1);}}
`;

function MeshBg() {
  return (
    <div style={{ position:"fixed",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none" }}>
      <div style={{ position:"absolute",width:"600px",height:"600px",borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,0.28) 0%,transparent 70%)",top:"-200px",left:"-100px",animation:"orb 12s ease-in-out infinite" }} />
      <div style={{ position:"absolute",width:"500px",height:"500px",borderRadius:"50%",background:"radial-gradient(circle,rgba(56,189,248,0.18) 0%,transparent 70%)",bottom:"-150px",right:"-100px",animation:"orb 15s ease-in-out infinite reverse" }} />
      <div style={{ position:"absolute",width:"400px",height:"400px",borderRadius:"50%",background:"radial-gradient(circle,rgba(168,85,247,0.15) 0%,transparent 70%)",top:"40%",left:"40%",animation:"orb 10s ease-in-out infinite 3s" }} />
      <div style={{ position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(120,80,255,0.07) 1px,transparent 1px)",backgroundSize:"40px 40px" }} />
    </div>
  );
}

function GradText({ children }) {
  return <span style={{ background:T.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>{children}</span>;
}

function Navbar({ page, setPage, user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 40px",height:"60px",background:"rgba(5,5,15,0.85)",backdropFilter:"blur(20px)",borderBottom:`1px solid ${T.border}` }}>
      <div style={{ display:"flex",alignItems:"center",gap:"20px" }}>
        <div onClick={() => setPage("home")} style={{ display:"flex",alignItems:"center",gap:"10px",cursor:"pointer" }}>
          <div style={{ width:"32px",height:"32px",borderRadius:"8px",background:T.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"15px",fontWeight:"800" }}>⬡</div>
          <span style={{ fontSize:"18px",fontWeight:"800",letterSpacing:"0.06em",background:"linear-gradient(135deg,#a78bfa,#38bdf8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>CodePrism</span>
        </div>
        <div style={{ display:"flex",gap:"4px" }}>
          {[["home","Home"],["review","Review"],["visualize","Visualize"]].map(([p,l]) => (
            <button key={p} onClick={() => setPage(p)} style={{ padding:"6px 16px",borderRadius:"8px",fontSize:"13px",fontWeight:"600",background:page===p?"rgba(124,58,237,0.2)":"transparent",color:page===p?T.violet:T.text2,border:page===p?`1px solid ${T.border2}`:"1px solid transparent",transition:"all 0.2s" }}>{l}</button>
          ))}
        </div>
      </div>
      <div style={{ display:"flex",gap:"10px",alignItems:"center" }}>
        {user ? (
          <div style={{ position: "relative" }} ref={dropdownRef}>
            <div 
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ 
                width: "38px", 
                height: "38px", 
                borderRadius: "50%", 
                background: T.grad,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: `2px solid ${T.border2}`,
                transition: "all 0.2s"
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <span style={{ fontSize: "16px", fontWeight: "600", color: "#fff" }}>
                {user.name?.charAt(0).toUpperCase() || "U"}
              </span>
            </div>
            
            {showDropdown && (
              <div style={{
                position: "absolute",
                top: "50px",
                right: 0,
                width: "220px",
                background: T.bgCard,
                border: `1px solid ${T.border2}`,
                borderRadius: "12px",
                backdropFilter: "blur(20px)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                overflow: "hidden",
                zIndex: 200,
                animation: "fadeUp 0.2s ease"
              }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ fontWeight: "600", color: T.text1 }}>{user.name}</div>
                  <div style={{ fontSize: "11px", color: T.text3 }}>{user.email}</div>
                </div>
                <button 
                  onClick={() => { setPage("profile"); setShowDropdown(false); }}
                  style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px", transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.1)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  👤 Profile
                </button>
                <button 
                  onClick={() => { setPage("history"); setShowDropdown(false); }}
                  style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.text2, cursor: "pointer", fontSize: "13px", transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.1)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  📜 Activity History
                </button>
                <button 
                  onClick={onLogout}
                  style={{ width: "100%", padding: "10px 16px", textAlign: "left", background: "transparent", border: "none", color: T.danger, cursor: "pointer", fontSize: "13px", borderTop: `1px solid ${T.border}`, transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(248,113,113,0.1)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  🚪 Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <button onClick={() => setPage("login")} style={{ padding:"7px 18px",borderRadius:"8px",fontSize:"13px",fontWeight:"600",background:"transparent",color:T.text2,border:`1px solid ${T.border2}` }}>Log in</button>
            <button onClick={() => setPage("signup")} style={{ padding:"7px 18px",borderRadius:"8px",fontSize:"13px",fontWeight:"700",background:T.grad,color:"#fff",border:"none",boxShadow:"0 0 20px rgba(99,60,255,0.4)" }}>Sign up</button>
          </>
        )}
      </div>
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function FloatCodeWindow() {
  const lines = [
    [["#c084fc","def "], ["#38bdf8","find_sum"], ["#94a3b8","(arr):"]],
    [["#94a3b8","  "], ["#e2e8f0","total"], ["#94a3b8"," = "], ["#fb923c","0"]],
    [["#94a3b8","  "], ["#c084fc","for "], ["#e2e8f0","i "], ["#c084fc","in "], ["#38bdf8","range"], ["#94a3b8","("], ["#38bdf8","len"], ["#94a3b8","(arr)):"]],
    [["#94a3b8","    "], ["#e2e8f0","total "], ["#94a3b8","+= arr[i]"]],
    [["#94a3b8","  "], ["#c084fc","return "], ["#e2e8f0","total"]],
    [["#4c3d7a","# Result: 6"]],
  ];
  return (
    <div style={{ position:"absolute",top:"20px",left:"0",width:"360px",borderRadius:"14px",overflow:"hidden",background:"rgba(10,8,28,0.92)",border:"1px solid rgba(124,58,237,0.35)",boxShadow:"0 32px 64px rgba(0,0,0,0.7)",animation:"floatA 6s ease-in-out infinite, borderGlow 4s ease-in-out infinite",backdropFilter:"blur(16px)" }}>
      <div style={{ display:"flex",alignItems:"center",gap:"6px",padding:"10px 14px",background:"rgba(8,6,22,0.95)",borderBottom:`1px solid ${T.border}` }}>
        {["#ff5f57","#febc2e","#28c840"].map((c,i) => <div key={i} style={{ width:"9px",height:"9px",borderRadius:"50%",background:c }} />)}
        <span style={{ marginLeft:"8px",fontSize:"11px",fontFamily:T.mono,color:T.text3 }}>find_sum.py — CodePrism</span>
      </div>
      <div style={{ display:"flex" }}>
        <div style={{ width:"36px",background:"rgba(8,6,22,0.6)",borderRight:`1px solid ${T.border}`,padding:"12px 0",textAlign:"right" }}>
          {lines.map((_,i) => <div key={i} style={{ fontSize:"11px",fontFamily:T.mono,color:T.text3,lineHeight:"1.75",paddingRight:"7px",height:"19.25px" }}>{i+1}</div>)}
        </div>
        <div style={{ padding:"12px 14px",flex:1 }}>
          {lines.map((tokens,i) => (
            <div key={i} style={{ fontSize:"11.5px",fontFamily:T.mono,lineHeight:"1.75",whiteSpace:"pre" }}>
              {tokens.map(([c,t],j) => <span key={j} style={{ color:c }}>{t}</span>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FloatScoreCard() {
  return (
    <div style={{ position:"absolute",top:"0",right:"-10px",width:"152px",borderRadius:"12px",background:"rgba(10,8,28,0.9)",border:"1px solid rgba(168,85,247,0.3)",boxShadow:"0 20px 40px rgba(0,0,0,0.5)",animation:"floatB 5s 0.5s ease-in-out infinite",backdropFilter:"blur(16px)",padding:"14px",zIndex:10 }}>
      <div style={{ fontSize:"10px",color:T.violet,fontWeight:"700",letterSpacing:"0.08em",fontFamily:T.mono,marginBottom:"10px" }}>CODE SCORE</div>
      {[["Quality","88","linear-gradient(90deg,#7c3aed,#38bdf8)"],["Perf","72","linear-gradient(90deg,#a855f7,#ec4899)"],["Safety","95","linear-gradient(90deg,#20d9a0,#38bdf8)"]].map(([label,val,grad],i) => (
        <div key={i} style={{ display:"flex",alignItems:"center",gap:"6px",marginBottom:i===2?0:"7px" }}>
          <span style={{ fontSize:"10px",color:T.text2,fontFamily:T.mono,width:"42px" }}>{label}</span>
          <div style={{ flex:1,height:"4px",background:"rgba(255,255,255,0.06)",borderRadius:"2px",overflow:"hidden" }}>
            <div style={{ height:"100%",width:`${val}%`,background:grad,borderRadius:"2px",animation:"shimmer 2s ease-in-out infinite" }} />
          </div>
          <span style={{ fontSize:"10px",color:T.text3,fontFamily:T.mono }}>{val}</span>
        </div>
      ))}
    </div>
  );
}

function FloatReviewCard() {
  return (
    <div style={{ position:"absolute",bottom:"0",right:"-20px",width:"200px",borderRadius:"14px",background:"rgba(12,10,30,0.94)",border:"1px solid rgba(56,189,248,0.3)",boxShadow:"0 24px 48px rgba(0,0,0,0.6)",animation:"floatB 7s 1s ease-in-out infinite",backdropFilter:"blur(16px)",padding:"16px",zIndex:10 }}>
      <div style={{ fontSize:"10px",fontWeight:"700",color:T.sky,letterSpacing:"0.1em",fontFamily:T.mono,marginBottom:"12px" }}>AI REVIEW</div>
      {["Bug Detection","Best Practices","Performance","Readability"].map((label,i) => (
        <div key={i} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:i===3?0:"9px" }}>
          <span style={{ fontSize:"12px",color:T.text1,fontWeight:"500" }}>{label}</span>
          <div style={{ width:"18px",height:"18px",borderRadius:"50%",background:"rgba(34,211,160,0.15)",border:"1px solid rgba(34,211,160,0.4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"9px",color:"#20d9a0" }}>✓</div>
        </div>
      ))}
    </div>
  );
}

function HomePage({ setPage }) {
  const features = [
    { icon:"⚡",title:"AI Code Review",desc:"Instant review — bugs, best practices, performance across 18+ languages.",page:"review",live:true },
    { icon:"◎",title:"Code Visualizer",desc:"Watch your code execute step by step — trees, graphs, stacks and more.",page:"visualize",live:true },
    { icon:"🔄",title:"Code Converter",desc:"Translate between languages — Python to JS, Java to Go, and more.",live:false },
    { icon:"📄",title:"Doc Generator",desc:"Auto-generate README, inline comments, and API docs from your codebase.",live:false },
    { icon:"🐛",title:"Debug Assistant",desc:"Paste your error, get root cause analysis and fix suggestions instantly.",live:false },
    { icon:"📋",title:"Review History",desc:"Save and revisit all past reviews. Track your code quality over time.",live:false },
  ];

  return (
    <div style={{ minHeight:"100vh",paddingTop:"60px",position:"relative",zIndex:1 }}>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",alignItems:"center",gap:"48px",padding:"64px 64px 72px",minHeight:"calc(100vh - 60px)",maxWidth:"1200px",margin:"0 auto" }}>
        <div style={{ animation:"fadeUp 0.8s ease both" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:"8px",padding:"6px 16px",borderRadius:"100px",background:"rgba(124,58,237,0.12)",border:`1px solid ${T.border2}`,marginBottom:"28px" }}>
            <span style={{ width:"6px",height:"6px",borderRadius:"50%",background:T.violet,animation:"pulse 2s infinite" }} />
            <span style={{ fontSize:"11px",fontWeight:"700",color:T.violet,letterSpacing:"0.08em" }}>AI-POWERED DEVELOPER TOOLKIT</span>
          </div>
          <h1 style={{ fontSize:"clamp(40px,4.5vw,68px)",fontWeight:"900",lineHeight:"1.05",letterSpacing:"-0.03em",marginBottom:"20px" }}>
            Code smarter.<br /><GradText>Ship faster.</GradText>
          </h1>
          <p style={{ fontSize:"16px",color:T.text2,maxWidth:"420px",marginBottom:"40px",lineHeight:"1.75" }}>
            CodePrism reviews your code, visualizes logic, and accelerates learning — all powered by AI, built for developers.
          </p>
          <div style={{ display:"flex",gap:"14px",flexWrap:"wrap" }}>
            <button onClick={() => setPage("review")} style={{ padding:"13px 28px",borderRadius:"12px",fontSize:"15px",fontWeight:"700",background:T.grad,color:"#fff",border:"none",boxShadow:"0 0 32px rgba(99,60,255,0.5)",transition:"all 0.2s" }}
              onMouseEnter={e => { e.target.style.transform="translateY(-3px)"; e.target.style.boxShadow="0 8px 40px rgba(99,60,255,0.65)"; }}
              onMouseLeave={e => { e.target.style.transform="translateY(0)"; e.target.style.boxShadow="0 0 32px rgba(99,60,255,0.5)"; }}>
              Start Reviewing →
            </button>
            <button onClick={() => setPage("visualize")} style={{ padding:"13px 28px",borderRadius:"12px",fontSize:"15px",fontWeight:"600",background:"rgba(255,255,255,0.04)",color:T.text1,border:`1px solid ${T.border2}`,transition:"all 0.2s" }}
              onMouseEnter={e => { e.target.style.background="rgba(124,58,237,0.1)"; e.target.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.background="rgba(255,255,255,0.04)"; e.target.style.transform="translateY(0)"; }}>
              Try Visualizer
            </button>
          </div>
        </div>
        <div style={{ position:"relative",height:"480px",animation:"fadeUp 1s 0.2s ease both",opacity:0,animationFillMode:"forwards" }}>
          <FloatScoreCard />
          <FloatCodeWindow />
          <FloatReviewCard />
        </div>
      </div>

      <div style={{ height:"1px",background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.5) 30%,rgba(99,102,241,0.7) 50%,rgba(59,130,246,0.5) 70%,transparent)" }} />

      <div style={{ display:"flex",justifyContent:"center",gap:"4rem",padding:"2.5rem 2rem",flexWrap:"wrap" }}>
        {[["2+","AI Tools Live"],["10+","Languages"],["100%","Free to start"],["0ms","Setup time"]].map(([n,l],i) => (
          <div key={i} style={{ textAlign:"center" }}>
            <div style={{ fontSize:"28px",fontWeight:"700",fontFamily:T.mono,background:T.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>{n}</div>
            <div style={{ fontSize:"11px",color:T.text3,marginTop:"4px",letterSpacing:"1px",textTransform:"uppercase" }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ height:"1px",background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.5) 30%,rgba(99,102,241,0.7) 50%,rgba(59,130,246,0.5) 70%,transparent)" }} />

      <div style={{ maxWidth:"1100px",margin:"0 auto",padding:"4rem 3rem" }}>
        <div style={{ fontSize:"11px",color:T.violet,letterSpacing:"2px",textTransform:"uppercase",marginBottom:"8px",fontFamily:T.mono }}>Features</div>
        <h2 style={{ fontSize:"34px",fontWeight:"800",marginBottom:"8px",letterSpacing:"-0.5px" }}>Everything a dev needs</h2>
        <p style={{ fontSize:"14px",color:T.text2,marginBottom:"2.5rem",lineHeight:"1.7" }}>Built by devs, for devs. Start with Review and Visualizer — more incoming.</p>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"16px" }}>
          {features.map((f,i) => (
            <div key={i} onClick={() => f.page && setPage(f.page)}
              style={{ padding:"1.4rem",borderRadius:"16px",background:T.bgCard,border:`1px solid ${T.border}`,cursor:f.page?"pointer":"default",transition:"all 0.25s",animation:`fadeUp ${0.5+i*0.08}s ease both` }}
              onMouseEnter={e => { e.currentTarget.style.border=`1px solid ${T.border2}`; e.currentTarget.style.transform="translateY(-5px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(124,58,237,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.border=`1px solid ${T.border}`; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
              <div style={{ width:"40px",height:"40px",borderRadius:"10px",background:"linear-gradient(135deg,rgba(124,58,237,0.18),rgba(59,130,246,0.08))",border:"1px solid rgba(124,58,237,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",marginBottom:"14px" }}>{f.icon}</div>
              <div style={{ display:"inline-block",fontSize:"10px",padding:"2px 9px",borderRadius:"20px",marginBottom:"10px",background:f.live?"rgba(16,185,129,0.1)":"rgba(124,58,237,0.08)",color:f.live?"#34d399":T.text2,border:`1px solid ${f.live?"rgba(16,185,129,0.2)":T.border}`,fontFamily:T.mono }}>{f.live?"✓ Live":"Coming soon"}</div>
              <h3 style={{ fontSize:"15px",fontWeight:"700",marginBottom:"6px",color:T.text1 }}>{f.title}</h3>
              <p style={{ fontSize:"12px",color:T.text2,lineHeight:"1.7" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height:"1px",background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.5) 30%,rgba(99,102,241,0.7) 50%,rgba(59,130,246,0.5) 70%,transparent)" }} />

      <div style={{ textAlign:"center",padding:"5rem 2rem 6rem",borderTop:`1px solid ${T.border}`,position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 50% at 50% 50%,rgba(124,58,237,0.1),transparent 70%)",pointerEvents:"none" }} />
        <div style={{ position:"relative",zIndex:1 }}>
          <h2 style={{ fontSize:"42px",fontWeight:"800",marginBottom:"12px",letterSpacing:"-1px" }}>Ready to <GradText>level up?</GradText></h2>
          <p style={{ color:T.text2,marginBottom:"2rem",fontSize:"15px" }}>Join thousands of developers shipping cleaner code.</p>
          <button onClick={() => setPage("signup")} style={{ padding:"14px 40px",borderRadius:"12px",fontSize:"15px",fontWeight:"700",background:T.grad,color:"#fff",border:"none",boxShadow:"0 0 40px rgba(99,60,255,0.5)",transition:"all 0.2s" }}
            onMouseEnter={e => { e.target.style.transform="translateY(-3px)"; e.target.style.boxShadow="0 8px 48px rgba(99,60,255,0.7)"; }}
            onMouseLeave={e => { e.target.style.transform="translateY(0)"; e.target.style.boxShadow="0 0 40px rgba(99,60,255,0.5)"; }}>
            Get Started Free →
          </button>
        </div>
      </div>

      <footer style={{ borderTop:`1px solid ${T.border}`,padding:"1.5rem 2.5rem",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"12px",color:"rgba(255,255,255,0.2)",flexWrap:"wrap",gap:"1rem" }}>
        <span style={{ fontFamily:T.mono,fontWeight:"700",background:"linear-gradient(135deg,#8b5cf6,#3b82f6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>CODEPRISM</span>
        <span>Built by devs, for devs — © 2026</span>
      </footer>
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ type, setPage, onAuth }) {
  const [form, setForm] = useState({ email:"",password:"",name:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLogin = type === "login";
  const inputStyle = { width:"100%",padding:"13px 16px",borderRadius:"10px",background:T.bgInput,border:`1px solid ${T.border}`,color:T.text1,fontSize:"14px",display:"block",transition:"border 0.2s",marginBottom:"14px" };

  const handleSubmit = async () => {
    if (!form.email || !form.password || (!isLogin && !form.name)) { setError("Please fill in all fields"); return; }
    setLoading(true); setError("");
    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/signup";
      const body = isLogin ? { email:form.email,password:form.password } : form;
      const res = await fetch(`${API}${endpoint}`, { method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body) });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onAuth(data.user);
      setPage("home");
    } catch (err) { setError(err.message || "Something went wrong"); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"80px 20px 40px",position:"relative",zIndex:1 }}>
      <div style={{ width:"100%",maxWidth:"420px",animation:"fadeUp 0.6s ease both" }}>
        <div style={{ textAlign:"center",marginBottom:"36px" }}>
          <div style={{ width:"48px",height:"48px",borderRadius:"14px",background:T.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",fontWeight:"800",margin:"0 auto 14px" }}>⬡</div>
          <h1 style={{ fontSize:"28px",fontWeight:"800",letterSpacing:"-0.02em",marginBottom:"6px" }}>{isLogin?"Welcome back":"Create account"}</h1>
          <p style={{ color:T.text2,fontSize:"14px" }}>{isLogin?"Sign in to your CodePrism account":"Start reviewing code with AI today"}</p>
        </div>
        <div style={{ background:T.bgCard,border:`1px solid ${T.border}`,borderRadius:"20px",padding:"32px",boxShadow:"0 40px 80px rgba(0,0,0,0.5)" }}>
          {!isLogin && (
            <>
              <label style={{ fontSize:"12px",fontWeight:"600",color:T.text2,letterSpacing:"0.06em",display:"block",marginBottom:"6px" }}>FULL NAME</label>
              <input style={inputStyle} placeholder="Your name" value={form.name} onChange={e => setForm({...form,name:e.target.value})} onFocus={e => e.target.style.border=`1px solid ${T.border2}`} onBlur={e => e.target.style.border=`1px solid ${T.border}`} />
            </>
          )}
          <label style={{ fontSize:"12px",fontWeight:"600",color:T.text2,letterSpacing:"0.06em",display:"block",marginBottom:"6px" }}>EMAIL</label>
          <input style={inputStyle} type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})} onFocus={e => e.target.style.border=`1px solid ${T.border2}`} onBlur={e => e.target.style.border=`1px solid ${T.border}`} />
          <label style={{ fontSize:"12px",fontWeight:"600",color:T.text2,letterSpacing:"0.06em",display:"block",marginBottom:"6px" }}>PASSWORD</label>
          <input style={{...inputStyle,marginBottom:"22px"}} type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({...form,password:e.target.value})} onFocus={e => e.target.style.border=`1px solid ${T.border2}`} onBlur={e => e.target.style.border=`1px solid ${T.border}`} />
          {error && <div style={{ background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.25)",borderRadius:"8px",padding:"10px 14px",color:"#f87171",fontSize:"12px",marginBottom:"14px" }}>⚠ {error}</div>}
          <button onClick={handleSubmit} disabled={loading} style={{ width:"100%",padding:"13px",borderRadius:"10px",fontSize:"15px",fontWeight:"700",background:loading?"rgba(20,15,45,0.9)":T.grad,color:loading?T.text3:"#fff",border:"none",boxShadow:loading?"none":"0 0 24px rgba(99,60,255,0.4)",marginBottom:"20px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px" }}>
            {loading ? (<><span style={{ width:"14px",height:"14px",border:"2px solid #4c3d7a",borderTop:"2px solid #38bdf8",borderRadius:"50%",display:"inline-block",animation:"spin 0.8s linear infinite" }} />Processing...</>) : (isLogin ? "Sign in →" : "Create account →")}
          </button>
        </div>
        <p style={{ textAlign:"center",marginTop:"22px",fontSize:"13px",color:T.text2 }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setPage(isLogin?"signup":"login")} style={{ color:T.violet,fontWeight:"600",cursor:"pointer" }}>{isLogin?"Sign up":"Log in"}</span>
        </p>
      </div>
    </div>
  );
}

// ─── REVIEW PAGE ──────────────────────────────────────────────────────────────
function ReviewPage() {
  const [code, setCode] = useState(`// Paste your code here and click Review\nfunction greet(name) {\n  console.log("Hello, " + name)\n}\n\ngreet("World");`);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("javascript");
  const [error, setError] = useState("");
  const ref = useRef(null);
  const lines = code.split("\n").length;

  const saveToHistory = async (response) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${API}/history/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          type: "review",
          title: `Code Review - ${lang}`,
          description: `Reviewed ${code.split("\n").length} lines of ${lang} code`,
          code: code,
          language: lang,
          output: response.substring(0, 500),
        }),
      });
    } catch (err) {
      console.error("Failed to save to history:", err);
    }
  };

  const handleTab = (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const s = e.target.selectionStart;
    const nc = code.substring(0,s) + "  " + code.substring(e.target.selectionEnd);
    setCode(nc);
    setTimeout(() => { ref.current.selectionStart = ref.current.selectionEnd = s+2; }, 0);
  };

  const handleReview = async () => {
    if (!code.trim()) return;
    setLoading(true); setReview(""); setError("");
    try {
      const token = localStorage.getItem("token");
      const prompt = `Review the following ${lang} code. Give a detailed code review covering: bugs, improvements, best practices, performance, and readability. Format with clear sections.\n\nCode:\n${code}`;
      const res = await fetch(`${API}/ai/get-review`, {
        method:"POST",
        headers:{"Content-Type":"application/json",...(token&&{Authorization:`Bearer ${token}`})},
        body:JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setReview(data.response);
      await saveToHistory(data.response);
    } catch { setError("Failed to connect. Make sure backend is running on port 3000."); }
    finally { setLoading(false); }
  };

  const renderReview = (text) => text.split("\n").map((line,i) => {
    if (line.startsWith("##")||line.startsWith("**")) return <div key={i} style={{ color:T.violet,fontWeight:"700",fontSize:"13px",marginTop:"18px",marginBottom:"7px",fontFamily:T.mono,borderBottom:`1px solid ${T.border}`,paddingBottom:"5px" }}>{line.replace(/#{1,3}\s?|\*\*/g,"")}</div>;
    if (line.startsWith("- ")||line.startsWith("* ")) return <div key={i} style={{ color:"#c4b5fd",fontSize:"12.5px",lineHeight:"1.75",display:"flex",gap:"8px",marginBottom:"2px" }}><span style={{ color:T.sky,flexShrink:0 }}>›</span><span>{line.slice(2)}</span></div>;
    if (!line.trim()) return <div key={i} style={{ height:"6px" }} />;
    return <div key={i} style={{ color:T.text2,fontSize:"12.5px",lineHeight:"1.75",fontFamily:T.mono }}>{line}</div>;
  });

  return (
    <div style={{ height:"100vh",display:"flex",flexDirection:"column",paddingTop:"60px",position:"relative",zIndex:1 }}>
      <div style={{ height:"48px",background:"rgba(8,6,20,0.95)",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",flexShrink:0 }}>
        <div style={{ padding:"4px 12px",borderRadius:"6px 6px 0 0",background:T.bg,border:`1px solid ${T.border}`,borderBottom:`1px solid ${T.bg}`,fontSize:"11px",fontFamily:T.mono,color:T.sky,marginBottom:"-1px" }}>main.{EXT_MAP[lang]||lang}</div>
        <div style={{ display:"flex",alignItems:"center",gap:"10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background:"rgba(20,15,45,0.9)",color:T.violet,border:`1px solid ${T.border}`,borderRadius:"6px",padding:"5px 10px",fontSize:"12px",fontFamily:T.mono }}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={handleReview} disabled={loading} style={{ padding:"7px 18px",borderRadius:"7px",fontSize:"12px",fontWeight:"700",background:loading?"rgba(20,15,45,0.9)":T.grad,color:loading?T.text3:"#fff",border:"none",letterSpacing:"0.06em",display:"flex",alignItems:"center",gap:"7px",boxShadow:loading?"none":"0 0 16px rgba(99,60,255,0.4)" }}>
            {loading?(<><span style={{ width:"10px",height:"10px",border:`2px solid ${T.text3}`,borderTop:`2px solid ${T.sky}`,borderRadius:"50%",display:"inline-block",animation:"spin 0.8s linear infinite" }} />REVIEWING...</>):"▶ REVIEW CODE"}
          </button>
        </div>
      </div>
      <div style={{ display:"flex",flex:1,overflow:"hidden" }}>
        <div style={{ width:"50%",display:"flex",flexDirection:"column",borderRight:`1px solid ${T.border}` }}>
          <div style={{ display:"flex",flex:1,overflow:"auto",background:"rgba(5,4,15,0.97)" }}>
            <div style={{ width:"44px",minWidth:"44px",background:"rgba(10,8,25,0.8)",borderRight:`1px solid ${T.border}`,padding:"14px 0",textAlign:"right",userSelect:"none" }}>
              {Array.from({length:lines},(_,i) => <div key={i} style={{ color:T.text3,fontSize:"12px",fontFamily:T.mono,lineHeight:"1.6",paddingRight:"8px",height:"19.2px" }}>{i+1}</div>)}
            </div>
            <textarea ref={ref} value={code} onChange={e => setCode(e.target.value)} onKeyDown={handleTab} spellCheck={false}
              style={{ flex:1,background:"transparent",color:T.text1,border:"none",outline:"none",resize:"none",padding:"14px 16px",fontSize:"12.5px",fontFamily:T.mono,lineHeight:"1.6",caretColor:T.sky }} />
          </div>
          <div style={{ height:"24px",background:"rgba(8,6,20,0.95)",borderTop:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:"14px",padding:"0 14px" }}>
            {[`Lines: ${lines}`,`Lang: ${lang}`,"UTF-8"].map((t,i) => <span key={i} style={{ fontSize:"11px",color:T.text3,fontFamily:T.mono }}>{t}</span>)}
          </div>
        </div>
        <div style={{ width:"50%",display:"flex",flexDirection:"column" }}>
          <div style={{ flex:1,overflowY:"auto",padding:"20px",background:"rgba(5,4,15,0.97)" }}>
            {!review&&!loading&&!error&&(<div style={{ height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"14px",opacity:0.4 }}><div style={{ fontSize:"32px",animation:"float 3s ease-in-out infinite" }}>◈</div><div style={{ color:T.text3,fontSize:"12px",textAlign:"center",lineHeight:"1.8",fontFamily:T.mono }}>Paste code on the left<br/>then click <strong style={{ color:T.sky }}>▶ REVIEW CODE</strong></div></div>)}
            {loading&&(<div style={{ height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"16px" }}><div style={{ width:"34px",height:"34px",border:`2.5px solid rgba(20,15,45,0.9)`,borderTop:`2.5px solid ${T.sky}`,borderRadius:"50%",animation:"spin 0.8s linear infinite" }} /><div style={{ color:T.sky,fontSize:"11px",letterSpacing:"0.14em",fontFamily:T.mono }}>ANALYZING CODE...</div></div>)}
            {error&&<div style={{ background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.25)",borderRadius:"8px",padding:"14px 16px",color:"#f87171",fontSize:"12.5px" }}>⚠ {error}</div>}
            {review&&!loading&&<div>{renderReview(review)}</div>}
          </div>
          <div style={{ height:"24px",background:"rgba(8,6,20,0.95)",borderTop:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:"7px",padding:"0 14px",justifyContent:"flex-end" }}>
            <div style={{ width:"6px",height:"6px",borderRadius:"50%",background:review?"#20d9a0":loading?"#f59e0b":T.text3 }} />
            <span style={{ fontSize:"11px",color:T.text3,fontFamily:T.mono }}>{review?"Review ready":loading?"Processing...":"Awaiting review"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage({ user, onAuth }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", bio: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setProfile(data.user);
        setStats(data.stats);
        setReviews(data.recentReviews || []);
        setFormData({ name: data.user.name, bio: data.user.bio || "" });
      }
    } catch (err) {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/profile/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setProfile(data.user);
        onAuth(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
        setSuccess("Profile updated successfully");
        setTimeout(() => setSuccess(""), 3000);
        setEditing(false);
      }
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!confirm("Are you sure you want to delete this review?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/profile/review/${reviewId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setReviews(reviews.filter(r => r._id !== reviewId));
        fetchProfile();
      }
    } catch (err) {
      setError("Failed to delete review");
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: "60px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: "40px", height: "40px", border: `2px solid ${T.border}`, borderTop: `2px solid ${T.violet}`, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px" }}>
            <GradText>Profile</GradText>
          </h1>
          <p style={{ color: T.text2 }}>Manage your account and view your coding journey</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: "800", color: T.violet }}>{stats?.totalReviews || 0}</div>
            <div style={{ fontSize: "12px", color: T.text2, marginTop: "4px" }}>Total Reviews</div>
          </div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: "800", color: T.sky }}>{stats?.totalCodeLines || 0}</div>
            <div style={{ fontSize: "12px", color: T.text2, marginTop: "4px" }}>Lines Reviewed</div>
          </div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: "800", color: T.success }}>{stats?.averageCodeQuality || "N/A"}</div>
            <div style={{ fontSize: "12px", color: T.text2, marginTop: "4px" }}>Avg Quality</div>
          </div>
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "16px", padding: "20px", textAlign: "center" }}>
            <div style={{ fontSize: "32px", fontWeight: "800", color: T.warn }}>{Object.keys(stats?.languageBreakdown || {}).length || 0}</div>
            <div style={{ fontSize: "12px", color: T.text2, marginTop: "4px" }}>Languages</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px" }}>
          <div style={{ animation: "fadeUp 0.6s ease both 0.2s" }}>
            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px", backdropFilter: "blur(10px)" }}>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <div style={{ width: "100px", height: "100px", margin: "0 auto 16px", borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px", fontWeight: "bold" }}>
                  {profile?.name?.charAt(0) || "U"}
                </div>
                {!editing ? (
                  <>
                    <h2 style={{ fontSize: "22px", fontWeight: "700", color: T.text1 }}>{profile?.name}</h2>
                    <p style={{ color: T.text2, fontSize: "13px", marginTop: "4px" }}>{profile?.email}</p>
                    <p style={{ color: T.text3, fontSize: "12px", marginTop: "8px" }}>
                      Joined {new Date(profile?.joinedDate).toLocaleDateString()}
                    </p>
                    {profile?.bio && (
                      <p style={{ color: T.text2, fontSize: "13px", marginTop: "16px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "10px" }}>
                        {profile.bio}
                      </p>
                    )}
                    <button onClick={() => setEditing(true)} style={{ marginTop: "20px", padding: "8px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: "rgba(124,58,237,0.2)", color: T.violet, border: `1px solid ${T.border2}`, cursor: "pointer" }}>
                      Edit Profile
                    </button>
                  </>
                ) : (
                  <div style={{ textAlign: "left" }}>
                    <div style={{ marginBottom: "16px" }}>
                      <label style={{ fontSize: "12px", color: T.text2, marginBottom: "4px", display: "block" }}>Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        style={{ width: "100%", padding: "10px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "14px" }}
                      />
                    </div>
                    <div style={{ marginBottom: "16px" }}>
                      <label style={{ fontSize: "12px", color: T.text2, marginBottom: "4px", display: "block" }}>Bio</label>
                      <textarea
                        value={formData.bio}
                        onChange={e => setFormData({ ...formData, bio: e.target.value })}
                        rows="4"
                        style={{ width: "100%", padding: "10px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, resize: "vertical", fontSize: "14px" }}
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                    {error && <div style={{ color: T.danger, fontSize: "12px", marginBottom: "12px" }}>{error}</div>}
                    {success && <div style={{ color: T.success, fontSize: "12px", marginBottom: "12px" }}>{success}</div>}
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={handleUpdate} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: T.grad, color: "#fff", border: "none", fontWeight: "600", cursor: "pointer" }}>Save Changes</button>
                      <button onClick={() => setEditing(false)} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: "transparent", border: `1px solid ${T.border}`, color: T.text2, cursor: "pointer" }}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {stats?.languageBreakdown && Object.keys(stats.languageBreakdown).length > 0 && (
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px", marginTop: "24px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px", color: T.text1 }}>Language Distribution</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {Object.entries(stats.languageBreakdown)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5)
                    .map(([lang, count]) => {
                      const percentage = Math.round((count / stats.totalReviews) * 100);
                      return (
                        <div key={lang}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                            <span style={{ fontSize: "12px", color: T.text2 }}>{lang}</span>
                            <span style={{ fontSize: "12px", color: T.text3 }}>{count} reviews ({percentage}%)</span>
                          </div>
                          <div style={{ height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "3px", overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${percentage}%`, background: T.grad, borderRadius: "3px" }} />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          <div style={{ animation: "fadeUp 0.6s ease both 0.3s" }}>
            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px", padding: "24px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "20px", color: T.text1 }}>Recent Reviews</h3>
              {reviews.length === 0 ? (
                <p style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No reviews yet. Start reviewing code!</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {reviews.map((review) => (
                    <div key={review._id} style={{ padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: `1px solid ${T.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}>
                        <div>
                          <span style={{ fontSize: "11px", color: T.sky, background: "rgba(56,189,248,0.1)", padding: "3px 10px", borderRadius: "4px", fontFamily: T.mono }}>{review.language || "Unknown"}</span>
                          <span style={{ fontSize: "11px", color: T.text3, marginLeft: "8px" }}>
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <button onClick={() => handleDeleteReview(review._id)} style={{ background: "transparent", border: "none", color: T.danger, cursor: "pointer", fontSize: "16px", padding: "4px" }} title="Delete review">
                          🗑️
                        </button>
                      </div>
                      <div style={{ fontSize: "12px", color: T.text2, marginBottom: "8px", lineHeight: "1.6", maxHeight: "80px", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {review.code?.substring(0, 200)}...
                      </div>
                      <div style={{ display: "flex", gap: "16px", fontSize: "11px", color: T.text3, marginTop: "8px" }}>
                        <span>📊 {review.code?.split("\n").length || 0} lines</span>
                        <span>🔤 {review.code?.length || 0} chars</span>
                      </div>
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
}

// ─── HISTORY PAGE ─────────────────────────────────────────────────────────────
function HistoryPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ show: false, type: null, id: null }); // type: 'single' or 'all'

  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, [filter, searchTerm, page]);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams({
        page,
        limit: 20,
        ...(filter !== "all" && { type: filter }),
        ...(searchTerm && { search: searchTerm }),
      });
      const res = await fetch(`${API}/history?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setActivities(data.activities);
        setTotalPages(data.pagination.pages);
      }
    } catch (err) {
      console.error("Failed to fetch history:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/history/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  };

  const deleteActivity = async (id) => {
    setConfirmModal({ show: true, type: 'single', id });
  };

  const confirmDelete = async () => {
    const { type, id } = confirmModal;
    try {
      const token = localStorage.getItem("token");
      if (type === 'single') {
        await fetch(`${API}/history/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
      } else if (type === 'all') {
        await fetch(`${API}/history`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      await fetchHistory();
      await fetchStats();
    } catch (err) {
      console.error("Failed to delete:", err);
    } finally {
      setConfirmModal({ show: false, type: null, id: null });
    }
  };

  const clearAllHistory = () => {
    if (activities.length === 0) return;
    setConfirmModal({ show: true, type: 'all', id: null });
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "review": return "🔍";
      case "visualize": return "◎";
      case "search": return "🔎";
      case "code_execution": return "⚡";
      case "conversion": return "🔄";
      default: return "📝";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "review": return T.sky;
      case "visualize": return T.violet;
      case "search": return T.warn;
      case "code_execution": return T.success;
      case "conversion": return T.blue;
      default: return T.text2;
    }
  };

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "40px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        
        <div style={{ textAlign: "center", marginBottom: "40px", animation: "fadeUp 0.6s ease both" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px" }}>
            <GradText>Activity History</GradText>
          </h1>
          <p style={{ color: T.text2 }}>Track all your code reviews, visualizations, and searches</p>
        </div>

        {stats && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px", marginBottom: "24px", animation: "fadeUp 0.6s ease both 0.1s" }}>
            {stats.map((stat) => (
              <div key={stat._id} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "16px", textAlign: "center" }}>
                <div style={{ fontSize: "24px" }}>{getTypeIcon(stat._id)}</div>
                <div style={{ fontSize: "24px", fontWeight: "700", color: getTypeColor(stat._id), marginTop: "8px" }}>{stat.count}</div>
                <div style={{ fontSize: "11px", color: T.text2, marginTop: "4px", textTransform: "capitalize" }}>{stat._id}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap", animation: "fadeUp 0.6s ease both 0.2s" }}>
          <button onClick={() => { setFilter("all"); setPage(1); }} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === "all" ? T.grad : "rgba(124,58,237,0.1)", color: filter === "all" ? "#fff" : T.text2, border: `1px solid ${filter === "all" ? T.border2 : T.border}`, cursor: "pointer" }}>All</button>
          {["review", "visualize", "search", "code_execution"].map((type) => (
            <button key={type} onClick={() => { setFilter(type); setPage(1); }} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: filter === type ? T.grad : "rgba(124,58,237,0.1)", color: filter === type ? "#fff" : T.text2, border: `1px solid ${filter === type ? T.border2 : T.border}`, cursor: "pointer", textTransform: "capitalize" }}>{type}</button>
          ))}
          <div style={{ flex: 1 }} />
          <input type="text" placeholder="Search history..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} style={{ padding: "8px 16px", borderRadius: "8px", background: T.bgInput, border: `1px solid ${T.border}`, color: T.text1, fontSize: "13px", width: "250px" }} />
          <button onClick={clearAllHistory} disabled={activities.length === 0} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", background: "transparent", color: activities.length === 0 ? T.text3 : T.danger, border: `1px solid ${activities.length === 0 ? T.border : T.danger}`, cursor: activities.length === 0 ? "not-allowed" : "pointer", opacity: activities.length === 0 ? 0.5 : 1 }}>Clear All</button>
        </div>

        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: "60px" }}>
            <div style={{ width: "40px", height: "40px", border: `2px solid ${T.border}`, borderTop: `2px solid ${T.violet}`, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
          </div>
        ) : activities.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px", background: T.bgCard, borderRadius: "16px", border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <div style={{ color: T.text3 }}>No activity yet. Start reviewing or visualizing code!</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {activities.map((activity, index) => (
              <div key={activity._id} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "12px", padding: "16px", transition: "all 0.2s", animation: `fadeUp 0.4s ease both ${index * 0.05}s`, cursor: "pointer" }} onClick={() => setSelectedActivity(activity)} onMouseEnter={e => e.currentTarget.style.borderColor = T.border2} onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ fontSize: "24px" }}>{getTypeIcon(activity.type)}</div>
                    <div>
                      <div style={{ fontWeight: "600", color: T.text1 }}>{activity.title}</div>
                      <div style={{ fontSize: "11px", color: T.text3, marginTop: "4px" }}>{new Date(activity.createdAt).toLocaleString()}</div>
                    </div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); deleteActivity(activity._id); }} style={{ background: "transparent", border: "none", color: T.danger, cursor: "pointer", fontSize: "14px", padding: "4px" }}>🗑️</button>
                </div>
                {activity.description && <div style={{ fontSize: "13px", color: T.text2, marginBottom: "8px" }}>{activity.description}</div>}
                {activity.language && <div style={{ display: "inline-block", fontSize: "10px", background: "rgba(124,58,237,0.1)", padding: "2px 8px", borderRadius: "4px", color: T.violet }}>{activity.language}</div>}
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "32px" }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: "8px 12px", borderRadius: "6px", background: "rgba(124,58,237,0.1)", border: `1px solid ${T.border}`, color: page === 1 ? T.text3 : T.text1, cursor: page === 1 ? "not-allowed" : "pointer" }}>Previous</button>
            <span style={{ padding: "8px 12px", color: T.text2 }}>Page {page} of {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: "8px 12px", borderRadius: "6px", background: "rgba(124,58,237,0.1)", border: `1px solid ${T.border}`, color: page === totalPages ? T.text3 : T.text1, cursor: page === totalPages ? "not-allowed" : "pointer" }}>Next</button>
          </div>
        )}

        {/* Custom Confirmation Modal */}
        {confirmModal.show && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", animation: "fadeUp 0.2s ease" }}>
            <div style={{ maxWidth: "420px", width: "100%", background: T.bgCard, border: `1px solid ${T.border2}`, borderRadius: "24px", padding: "28px 24px", textAlign: "center", boxShadow: "0 32px 64px rgba(0,0,0,0.5)" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>{confirmModal.type === 'all' ? "⚠️" : "🗑️"}</div>
              <h3 style={{ fontSize: "22px", fontWeight: "700", color: T.text1, marginBottom: "8px" }}>
                {confirmModal.type === 'all' ? "Clear All History?" : "Delete Activity?"}
              </h3>
              <p style={{ fontSize: "13px", color: T.text2, lineHeight: "1.6", marginBottom: "24px" }}>
                {confirmModal.type === 'all' 
                  ? "This action will permanently delete your entire activity history. This cannot be undone."
                  : "Are you sure you want to delete this activity? This action cannot be undone."}
              </p>
              <div style={{ display: "flex", gap: "12px" }}>
                <button 
                  onClick={() => setConfirmModal({ show: false, type: null, id: null })} 
                  style={{ flex: 1, padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", border: `1px solid ${T.border}`, color: T.text2, fontSize: "13px", fontWeight: "600", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete} 
                  style={{ flex: 1, padding: "12px", borderRadius: "10px", background: T.danger, border: "none", color: "#fff", fontSize: "13px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#ff7b7b"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = T.danger; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  {confirmModal.type === 'all' ? "Clear All" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Activity Detail Modal */}
        {selectedActivity && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }} onClick={() => setSelectedActivity(null)}>
            <div style={{ maxWidth: "700px", width: "100%", maxHeight: "80vh", overflow: "auto", background: T.bgCard, border: `1px solid ${T.border2}`, borderRadius: "20px", padding: "24px" }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ fontSize: "32px" }}>{getTypeIcon(selectedActivity.type)}</div>
                  <div>
                    <div style={{ fontSize: "18px", fontWeight: "700", color: T.text1 }}>{selectedActivity.title}</div>
                    <div style={{ fontSize: "12px", color: T.text3 }}>{new Date(selectedActivity.createdAt).toLocaleString()}</div>
                  </div>
                </div>
                <button onClick={() => setSelectedActivity(null)} style={{ background: "transparent", border: "none", color: T.text2, fontSize: "24px", cursor: "pointer" }}>✕</button>
              </div>
              {selectedActivity.description && <div style={{ marginBottom: "16px", padding: "12px", background: "rgba(124,58,237,0.05)", borderRadius: "8px" }}><div style={{ fontSize: "12px", color: T.text3, marginBottom: "4px" }}>Description</div><div style={{ color: T.text2 }}>{selectedActivity.description}</div></div>}
              {selectedActivity.code && <div style={{ marginBottom: "16px" }}><div style={{ fontSize: "12px", color: T.text3, marginBottom: "8px" }}>Code</div><pre style={{ background: "rgba(0,0,0,0.4)", padding: "12px", borderRadius: "8px", overflow: "auto", fontSize: "11px", fontFamily: T.mono, color: T.text2 }}>{selectedActivity.code.length > 500 ? selectedActivity.code.substring(0, 500) + "..." : selectedActivity.code}</pre></div>}
              {selectedActivity.output && <div style={{ marginBottom: "16px" }}><div style={{ fontSize: "12px", color: T.text3, marginBottom: "8px" }}>Output / Response</div><div style={{ background: "rgba(0,0,0,0.4)", padding: "12px", borderRadius: "8px", color: T.success, fontFamily: T.mono, fontSize: "12px" }}>{selectedActivity.output}</div></div>}
              {selectedActivity.input && <div style={{ marginBottom: "16px" }}><div style={{ fontSize: "12px", color: T.text3, marginBottom: "8px" }}>Search Query</div><div style={{ background: "rgba(56,189,248,0.1)", padding: "8px 12px", borderRadius: "8px", color: T.sky }}>"{selectedActivity.input}"</div></div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── TREE RENDERER ────────────────────────────────────────────────────────────
function TreeRenderer({ data, step }) {
  if (!data || !data.nodes) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No tree data available</div>;
  
  const { nodes, root } = data;
  const activeId = step?.nodeId ?? null;
  
  const pos = {};
  function layout(id, x, y, spread) {
    if (!id) return;
    const n = nodes.find(n => n.id === id);
    if (!n) return;
    pos[id] = { x, y };
    if (n.left) layout(n.left, x - spread, y + 72, spread / 1.8);
    if (n.right) layout(n.right, x + spread, y + 72, spread / 1.8);
  }
  layout(root, 300, 50, 130);
  
  const highlightEdge = step?.highlightEdge;

  return (
    <svg width="100%" viewBox="0 0 600 320" style={{ overflow: "visible" }}>
      <defs><marker id="tarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="rgba(120,80,255,0.5)" strokeWidth="1.5"/></marker></defs>
      {nodes.map(n => {
        const p = pos[n.id];
        if (!p) return null;
        return [n.left, n.right].map(childId => {
          if (!childId) return null;
          const c = pos[childId];
          if (!c) return null;
          const isHiEdge = highlightEdge && highlightEdge.from === n.id && highlightEdge.to === childId;
          return <line key={`${n.id}-${childId}`} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke={isHiEdge ? T.violet : "rgba(120,80,255,0.3)"} strokeWidth={isHiEdge ? 3 : 2} markerEnd={isHiEdge ? "url(#tarr)" : undefined} style={{ transition: "stroke 0.3s ease" }} />;
        });
      })}
      {nodes.map(n => {
        const p = pos[n.id];
        if (!p) return null;
        const isActive = n.id === activeId;
        const isRoot = n.id === root;
        return <g key={n.id}><circle cx={p.x} cy={p.y} r={24} fill={isActive ? "rgba(124,58,237,0.4)" : isRoot ? "rgba(56,189,248,0.15)" : "rgba(15,12,35,0.9)"} stroke={isActive ? T.violet : isRoot ? T.sky : "rgba(120,80,255,0.4)"} strokeWidth={isActive ? 3 : 2} style={{ transition: "all 0.3s ease" }} /><text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "14px", fontFamily: T.mono, fill: isActive ? T.violet : isRoot ? T.sky : T.text1, fontWeight: isActive ? 700 : 400 }}>{n.value}</text></g>;
      })}
    </svg>
  );
}

// ─── GRAPH RENDERER ───────────────────────────────────────────────────────────
function GraphRenderer({ data, step }) {
  if (!data || !data.nodes) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No graph data available</div>;
  
  const { nodes, edges } = data;
  const visited = new Set(step?.visitedNodes ?? []);
  const curEdge = step?.currentEdge ?? null;
  const bfsQueue = step?.queue ?? [];

  let pmap = {};
  if (nodes[0] && nodes[0].x !== undefined && nodes[0].y !== undefined) {
    nodes.forEach(n => pmap[n.id] = { x: n.x, y: n.y });
  } else {
    const radius = 120;
    const centerX = 300, centerY = 150;
    nodes.forEach((n, i) => { const angle = (i * 2 * Math.PI) / nodes.length; pmap[n.id] = { x: centerX + radius * Math.cos(angle), y: centerY + radius * Math.sin(angle) }; });
  }

  return (
    <svg width="100%" viewBox="0 0 600 320">
      <defs><marker id="garr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke={T.sky} strokeWidth="1.5"/></marker></defs>
      {edges.map((e, i) => { const a = pmap[e.from], b = pmap[e.to]; if (!a || !b) return null; const isActive = curEdge && curEdge.from === e.from && curEdge.to === e.to; return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isActive ? T.sky : "rgba(120,80,255,0.4)"} strokeWidth={isActive ? 3 : 2} markerEnd={e.directed ? "url(#garr)" : undefined} style={{ transition: "stroke 0.3s ease" }} />; })}
      {nodes.map(n => { const p = pmap[n.id]; if (!p) return null; const isVisited = visited.has(n.id); const isCurrent = curEdge && (curEdge.to === n.id || curEdge.from === n.id); const inQueue = bfsQueue.includes(n.id); return <g key={n.id}><circle cx={p.x} cy={p.y} r={28} fill={isCurrent ? "rgba(56,189,248,0.3)" : isVisited ? "rgba(32,217,160,0.2)" : "rgba(15,12,35,0.9)"} stroke={isCurrent ? T.sky : isVisited ? T.success : "rgba(120,80,255,0.5)"} strokeWidth={isCurrent ? 3 : 2} style={{ transition: "all 0.3s ease" }} /><text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "14px", fontFamily: T.mono, fontWeight: 700, fill: isCurrent ? T.sky : isVisited ? T.success : T.text1 }}>{n.label || n.id}</text>{inQueue && !isVisited && <circle cx={p.x} cy={p.y} r={34} fill="none" stroke={T.warn} strokeWidth={2} strokeDasharray="4 4" opacity={0.7}/>}</g>; })}
      {bfsQueue.length > 0 && <g><text x="10" y="310" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.text3, letterSpacing: "0.08em" }}>QUEUE:</text>{bfsQueue.slice(0, 8).map((id, i) => { const n = nodes.find(n => n.id === id); return <text key={id} x={70 + i * 30} y="310" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.warn }}>{n?.label || id}</text>; })}</g>}
    </svg>
  );
}

// ─── STACK RENDERER ───────────────────────────────────────────────────────────
function StackRenderer({ step }) {
  if (!step) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No stack data available</div>;
  const stackState = step?.stackState ?? [];
  const op = step?.op ?? "";
  const opVal = step?.value ?? "";
  const display = [...stackState].reverse().slice(0, 8);
  const W = 200, itemH = 44, gap = 4;
  const opColor = op === "push" ? T.success : op === "pop" ? T.danger : T.text2;
  const opBg = op === "push" ? "rgba(32,217,160,0.15)" : op === "pop" ? "rgba(248,113,113,0.15)" : "rgba(15,12,35,0.6)";

  return (
    <svg width="100%" viewBox="0 0 600 320">
      <rect x="40" y="20" width="140" height="36" rx="8" fill={opBg} stroke={opColor} strokeWidth="1.5" opacity="0.9"/>
      <text x="110" y="38" textAnchor="middle" dominantBaseline="central" style={{ fontSize: "12px", fontFamily: T.mono, fill: opColor, fontWeight: 700 }}>{op.toUpperCase()} {opVal !== "" ? opVal : ""}</text>
      <text x="290" y="28" textAnchor="middle" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.text3, letterSpacing: "0.1em" }}>STACK (top → bottom)</text>
      {display.map((v, i) => { const y = 50 + i * (itemH + gap); const isTop = i === 0; const isNew = op === "push" && i === 0; return <g key={i}><rect x={190} y={y} width={W} height={itemH} rx={6} fill={isNew ? "rgba(124,58,237,0.35)" : isTop ? "rgba(124,58,237,0.2)" : "rgba(15,12,35,0.8)"} stroke={isTop ? T.violet : "rgba(120,80,255,0.3)"} strokeWidth={isTop ? 2.5 : 1.5} style={{ transition: "all 0.3s ease" }} /><text x={290} y={y + itemH / 2} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "14px", fontFamily: T.mono, fill: isTop ? T.violet : T.text1, fontWeight: isTop ? 700 : 400 }}>{v}</text>{isTop && <text x={410} y={y + itemH / 2} dominantBaseline="central" style={{ fontSize: "11px", fontFamily: T.mono, fill: T.violet }}>← top</text>}</g>; })}
      {display.length === 0 && <rect x={190} y={50} width={W} height={itemH} rx={6} fill="rgba(15,12,35,0.5)" stroke="rgba(120,80,255,0.15)" strokeWidth="1.5" strokeDasharray="4 3"/>}
      <rect x={188} y={50 + display.length * (itemH + gap)} width={W + 4} height={5} rx={2} fill="rgba(120,80,255,0.4)"/>
    </svg>
  );
}

// ─── QUEUE RENDERER ───────────────────────────────────────────────────────────
function QueueRenderer({ step }) {
  if (!step) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No queue data available</div>;
  const queueState = step?.queueState ?? [];
  const op = step?.op ?? "";
  const opVal = step?.value ?? "";
  const display = queueState.slice(0, 7);
  const itemW = 80, itemH = 52, gap = 8;
  const totalW = display.length * (itemW + gap) - gap;
  const startX = Math.max(40, (600 - totalW) / 2);

  return (
    <svg width="100%" viewBox="0 0 600 240">
      <text x="300" y="24" textAnchor="middle" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.text3, letterSpacing: "0.1em" }}>QUEUE — FIFO (Front ← → Back)</text>
      {op === "dequeue" && <><text x={startX - 25} y="100" textAnchor="middle" style={{ fontSize: "24px", fill: T.danger }}>←</text><text x={startX - 25} y="125" textAnchor="middle" style={{ fontSize: "9px", fontFamily: T.mono, fill: T.danger }}>OUT</text></>}
      {display.map((v, i) => { const x = startX + i * (itemW + gap); const isFront = i === 0; const isBack = i === display.length - 1 && op === "enqueue"; return <g key={i}><rect x={x} y={70} width={itemW} height={itemH} rx={6} fill={isFront ? "rgba(32,217,160,0.2)" : isBack ? "rgba(56,189,248,0.2)" : "rgba(15,12,35,0.8)"} stroke={isFront ? T.success : isBack ? T.sky : "rgba(120,80,255,0.3)"} strokeWidth={isFront || isBack ? 2.5 : 1.5} style={{ transition: "all 0.3s ease" }} /><text x={x + itemW / 2} y={96} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "14px", fontFamily: T.mono, fill: isFront ? T.success : isBack ? T.sky : T.text1, fontWeight: isFront || isBack ? 700 : 400 }}>{v}</text>{isFront && <text x={x + itemW / 2} y={140} textAnchor="middle" style={{ fontSize: "9px", fontFamily: T.mono, fill: T.success }}>FRONT</text>}</g>; })}
      {display.length === 0 && <rect x={250} y={70} width={itemW} height={itemH} rx={6} fill="rgba(15,12,35,0.5)" stroke="rgba(120,80,255,0.15)" strokeWidth="1.5" strokeDasharray="4 3"/>}
      {op === "enqueue" && <><text x={startX + display.length * (itemW + gap) + 15} y="100" style={{ fontSize: "24px", fill: T.sky }}>→</text><text x={startX + display.length * (itemW + gap) + 15} y="125" style={{ fontSize: "9px", fontFamily: T.mono, fill: T.sky }}>IN</text></>}
    </svg>
  );
}

// ─── ARRAY RENDERER ───────────────────────────────────────────────────────────
function ArrayRenderer({ data, step }) {
  const arr = step?.arrayState ?? data?.initial ?? [];
  const hi = new Set(step?.highlightIndices ?? []);
  const ptrs = step?.pointers ?? {};
  const swapped = step?.swapped ?? false;
  const n = arr.length;
  const cellW = Math.min(72, Math.floor(560 / n));
  const cellH = 56;
  const startX = (600 - n * cellW) / 2;
  const y = 90;

  if (n === 0) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No array data available</div>;

  return (
    <svg width="100%" viewBox="0 0 600 220">
      {swapped && <g><rect x="225" y="8" width="150" height="26" rx="13" fill="rgba(248,113,113,0.15)" stroke={T.danger} strokeWidth="1"/><text x="300" y="21" textAnchor="middle" dominantBaseline="central" style={{ fontSize: "11px", fontFamily: T.mono, fill: T.danger, fontWeight: 600 }}>↔ SWAPPED</text></g>}
      {Object.entries(ptrs).map(([k, v]) => { if (v < 0 || v >= n) return null; const x = startX + v * cellW + cellW / 2; return <g key={k}><text x={x} y={y - 14} textAnchor="middle" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.sky, fontWeight: 600 }}>{k}</text><line x1={x} y1={y - 6} x2={x} y2={y} stroke={T.sky} strokeWidth={1.5}/></g>; })}
      {arr.map((v, i) => { const x = startX + i * cellW; const isHi = hi.has(i); const isSwap = isHi && swapped; return <g key={i}><rect x={x + 1} y={y} width={cellW - 2} height={cellH} rx={4} fill={isSwap ? "rgba(248,113,113,0.3)" : isHi ? "rgba(124,58,237,0.3)" : "rgba(15,12,35,0.8)"} stroke={isSwap ? T.danger : isHi ? T.violet : "rgba(120,80,255,0.3)"} strokeWidth={isHi ? 2.5 : 1.5} style={{ transition: "all 0.3s ease" }} /><text x={x + cellW / 2} y={y + cellH / 2} textAnchor="middle" dominantBaseline="central" style={{ fontSize: cellW < 50 ? "12px" : "14px", fontFamily: T.mono, fill: isSwap ? T.danger : isHi ? T.violet : T.text1, fontWeight: isHi ? 700 : 400 }}>{v}</text><text x={x + cellW / 2} y={y + cellH + 16} textAnchor="middle" style={{ fontSize: "9px", fontFamily: T.mono, fill: T.text3 }}>{i}</text></g>; })}
    </svg>
  );
}

// ─── LINKED LIST RENDERER ─────────────────────────────────────────────────────
function LinkedListRenderer({ step }) {
  if (!step || !step.nodes) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No linked list data available</div>;
  const { nodes, highlightId, head, pointerLabel } = step;
  const display = nodes.slice(0, 6);
  const nodeW = 100, nodeH = 56, arrowW = 45;
  const totalW = display.length * (nodeW + arrowW) - arrowW;
  const startX = Math.max(20, (600 - totalW) / 2);
  const y = 90;

  return (
    <svg width="100%" viewBox="0 0 600 220">
      <defs><marker id="llarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="rgba(120,80,255,0.6)" strokeWidth="1.5"/></marker></defs>
      {display.map((n, i) => { const x = startX + i * (nodeW + arrowW); const isHi = n.id === highlightId; const isHead = n.id === head; const valW = nodeW * 0.55; return <g key={n.id}><rect x={x} y={y} width={nodeW} height={nodeH} rx={8} fill={isHi ? "rgba(124,58,237,0.35)" : "rgba(15,12,35,0.8)"} stroke={isHi ? T.violet : "rgba(120,80,255,0.4)"} strokeWidth={isHi ? 3 : 2} style={{ transition: "all 0.3s ease" }} /><line x1={x + valW} y1={y} x2={x + valW} y2={y + nodeH} stroke="rgba(120,80,255,0.2)" strokeWidth="1"/><text x={x + valW / 2} y={y + nodeH / 2} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "14px", fontFamily: T.mono, fill: isHi ? T.violet : T.text1, fontWeight: isHi ? 700 : 400 }}>{n.value}</text><text x={x + valW + (nodeW - valW) / 2} y={y + nodeH / 2} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "12px", fontFamily: T.mono, fill: n.next ? T.sky : T.text3 }}>{n.next ? "→" : "∅"}</text>{isHead && <text x={x + nodeW / 2} y={y - 15} textAnchor="middle" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.sky, fontWeight: 600 }}>HEAD</text>}{isHead && <line x1={x + nodeW / 2} y1={y - 8} x2={x + nodeW / 2} y2={y} stroke={T.sky} strokeWidth={1.5}/>}{isHi && <text x={x + nodeW / 2} y={y + nodeH + 18} textAnchor="middle" style={{ fontSize: "10px", fontFamily: T.mono, fill: T.violet, fontWeight: 600 }}>{pointerLabel || "current"}</text>}{n.next && i < display.length - 1 && <line x1={x + nodeW} y1={y + nodeH / 2} x2={x + nodeW + arrowW} y2={y + nodeH / 2} stroke="rgba(120,80,255,0.5)" strokeWidth={2} markerEnd="url(#llarr)"/>}</g>; })}
    </svg>
  );
}

// ─── CLASS RENDERER ───────────────────────────────────────────────────────────
function ClassRenderer({ data }) {
  if (!data || !data.classes) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No class data available</div>;
  const { classes } = data;
  const classW = 188;
  const getH = c => 42 + c.properties.length * 18 + (c.properties.length > 0 ? 8 : 0) + c.methods.length * 18 + 10;
  const parent = classes.find(c => !c.extends);
  const children = classes.filter(c => c.extends);
  const parentH = parent ? getH(parent) : 60;
  const parentX = (600 - classW) / 2;
  const parentY = 20;
  const childY = parentY + parentH + 70;
  const spacing = 600 / (children.length + 1);

  function ClassBox({ c, x, y, isParent }) { const h = getH(c); let oy = y + 42; return <g><rect x={x} y={y} width={classW} height={h} rx={8} fill="rgba(10,8,28,0.8)" stroke={isParent ? T.sky : "rgba(120,80,255,0.4)"} strokeWidth={isParent ? 2 : 1.5}/><rect x={x} y={y} width={classW} height={36} rx={8} fill={isParent ? "rgba(56,189,248,0.15)" : "rgba(124,58,237,0.15)"} stroke="none"/><rect x={x} y={y + 28} width={classW} height={8} fill={isParent ? "rgba(56,189,248,0.15)" : "rgba(124,58,237,0.15)"} stroke="none"/>{c.isAbstract && <text x={x + classW / 2} y={y + 10} textAnchor="middle" style={{ fontSize: "8px", fontFamily: T.mono, fill: T.text3, fontStyle: "italic" }}>«abstract»</text>}<text x={x + classW / 2} y={y + (c.isAbstract ? 26 : 18)} textAnchor="middle" dominantBaseline="central" style={{ fontSize: "13px", fontFamily: T.mono, fill: isParent ? T.sky : T.violet, fontWeight: 600 }}>{c.name}</text><line x1={x} y1={y + 36} x2={x + classW} y2={y + 36} stroke="rgba(120,80,255,0.2)" strokeWidth="1"/>{c.properties.map((p, i) => <text key={i} x={x + 10} y={oy + i * 18} dominantBaseline="central" style={{ fontSize: "11px", fontFamily: T.mono, fill: T.text2 }}>− {p}</text>)}{c.properties.length > 0 && <line x1={x} y1={oy + c.properties.length * 18 + 2} x2={x + classW} y2={oy + c.properties.length * 18 + 2} stroke="rgba(120,80,255,0.15)" strokeWidth="1"/>}{c.methods.map((m, i) => <text key={i} x={x + 10} y={oy + c.properties.length * 18 + (c.properties.length > 0 ? 10 : 0) + i * 18} dominantBaseline="central" style={{ fontSize: "11px", fontFamily: T.mono, fill: T.text1 }}>+ {m}</text>)}</g>; }

  return <svg width="100%" viewBox={`0 0 600 ${childY + (children.length > 0 ? getH(children[0]) : 0) + 40}`}>{parent && <ClassBox c={parent} x={parentX} y={parentY} isParent={true}/>}{children.map((c, i) => { const cx = spacing * (i + 1) - classW / 2; const cy = childY; return <g key={c.name}><ClassBox c={c} x={cx} y={cy} isParent={false}/>{parent && <><line x1={cx + classW / 2} y1={cy} x2={parentX + classW / 2} y2={parentY + parentH} stroke="rgba(120,80,255,0.4)" strokeWidth={2} strokeDasharray="6 4"/><polygon points={`${parentX + classW / 2},${parentY + parentH} ${parentX + classW / 2 - 8},${parentY + parentH + 14} ${parentX + classW / 2 + 8},${parentY + parentH + 14}`} fill="none" stroke="rgba(120,80,255,0.5)" strokeWidth={2}/></>}</g>; })}<text x="300" y={childY + (children.length > 0 ? getH(children[0]) : 0) + 26} textAnchor="middle" style={{ fontSize: "9px", fontFamily: T.mono, fill: T.text3 }}>dashed arrow = inherits / extends</text></svg>;
}

// ─── LOOP RENDERER ────────────────────────────────────────────────────────────
function LoopRenderer({ step, steps, cur }) {
  if (!step) return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>No loop data available</div>;
  const vars = step.variables ?? {};
  const phase = step.loopPhase ?? "body";
  const lineNum = step.line ?? 1;
  const pct = steps.length > 1 ? Math.round((cur / (steps.length - 1)) * 100) : 100;
  const phaseColor = { init: T.sky, condition: T.warn, body: T.violet, update: T.success, output: T.text1 }[phase] ?? T.text2;
  const allOutputs = steps.slice(0, cur + 1).filter(s => s.output).map(s => s.output);

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
        <div style={{ padding: "4px 14px", borderRadius: "20px", background: "rgba(15,12,35,0.7)", border: `1px solid ${phaseColor}`, fontSize: "10px", fontFamily: T.mono, color: phaseColor, fontWeight: 600 }}>{phase.toUpperCase()}</div>
        <div style={{ padding: "4px 14px", borderRadius: "20px", background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.25)", fontSize: "10px", fontFamily: T.mono, color: T.sky }}>Line {lineNum}</div>
      </div>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
        {Object.entries(vars).map(([k, v]) => <div key={k} style={{ padding: "8px 14px", background: "rgba(15,12,35,0.7)", border: `1px solid ${T.border}`, borderRadius: "8px", display: "flex", gap: "8px", alignItems: "center" }}><span style={{ fontSize: "12px", fontFamily: T.mono, color: T.sky, fontWeight: 600 }}>{k}</span><span style={{ fontSize: "13px", fontFamily: T.mono, color: "#fb923c", fontWeight: 700 }}>{JSON.stringify(v)}</span></div>)}
      </div>
      {allOutputs.length > 0 && <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: "8px", border: `1px solid ${T.border}`, padding: "10px 14px", marginBottom: "10px" }}>{allOutputs.map((o, i) => <div key={i} style={{ fontFamily: T.mono, fontSize: "12px", color: T.success, display: "flex", gap: "6px", marginBottom: i < allOutputs.length - 1 ? "4px" : 0 }}><span style={{ color: T.text3 }}>›</span><span>{o}</span></div>)}</div>}
      <div><div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", fontFamily: T.mono, color: T.text3, marginBottom: "5px" }}><span>Execution progress</span><span>{cur + 1} / {steps.length}</span></div><div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}><div style={{ height: "100%", width: `${pct}%`, background: T.grad, borderRadius: "2px", transition: "width 0.3s ease" }}/></div></div>
    </div>
  );
}

// ─── VISUALIZER PAGE ──────────────────────────────────────────────────────────
function VisualizerPage() {
  const [code, setCode] = useState(`// Bubble Sort Visualization\nfunction bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n - 1; i++) {\n    console.log(\`Pass \${i + 1}\`);\n    for (let j = 0; j < n - i - 1; j++) {\n      console.log(\`  Comparing \${arr[j]} and \${arr[j+1]}\`);\n      if (arr[j] > arr[j+1]) {\n        console.log(\`    Swapping \${arr[j]} and \${arr[j+1]}\`);\n        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}\n\nconst array = [5, 3, 8, 1, 9];\nconsole.log("Original array:", array);\nbubbleSort(array);\nconsole.log("Sorted array:", array);`);
  
  const [lang, setLang] = useState("javascript");
  const [visData, setVisData] = useState(null);
  const [steps, setSteps] = useState([]);
  const [cur, setCur] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [realConsoleOutput, setRealConsoleOutput] = useState([]);
  const timerRef = useRef(null);
  const codeRef = useRef(null);
  const stepListRef = useRef(null);
  const codeLines = code.split("\n");
  const totalLines = codeLines.length;

  const saveToHistory = async (data) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${API}/history/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          type: "visualize",
          title: `Visualization - ${data.type}`,
          description: `Visualized ${data.type} code with ${data.steps?.length || 0} steps`,
          code: code,
          language: lang,
          output: `Type: ${data.type}, Steps: ${data.steps?.length || 0}`,
        }),
      });
    } catch (err) {
      console.error("Failed to save to history:", err);
    }
  };

  const handleTab = (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const s = e.target.selectionStart;
    const nc = code.substring(0, s) + "  " + code.substring(e.target.selectionEnd);
    setCode(nc);
    setTimeout(() => { codeRef.current.selectionStart = codeRef.current.selectionEnd = s + 2; }, 0);
  };

  const stopPlay = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const handleVisualize = async () => {
    if (!code.trim()) return;
    stopPlay();
    setVisData(null);
    setSteps([]);
    setCur(-1);
    setError("");
    setRealConsoleOutput([]);
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/api/visualize`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
        body: JSON.stringify({ code, language: lang }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      setVisData(data);
      setSteps(data.steps || []);
      setRealConsoleOutput(data.executionOutput || []);
      setCur(0);
      await saveToHistory(data);
    } catch (err) {
      setError(err.message || "Failed to connect. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const goTo = (i) => {
    if (i < 0 || i >= steps.length) return;
    setCur(i);
  };

  const togglePlay = () => {
    if (playing) { stopPlay(); return; }
    if (cur >= steps.length - 1) setCur(0);
    setPlaying(true);
    timerRef.current = setInterval(() => {
      setCur(prev => {
        if (prev >= steps.length - 1) { stopPlay(); return prev; }
        return prev + 1;
      });
    }, 1000);
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  useEffect(() => {
    if (stepListRef.current && cur >= 0) {
      const el = stepListRef.current.querySelector(`[data-step="${cur}"]`);
      if (el) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [cur]);

  const currentStep = steps[cur] ?? null;
  const prevVars = cur > 0 ? steps[cur - 1]?.variables ?? {} : {};
  const allOutputs = steps.slice(0, cur + 1).filter(s => s.output != null && s.output !== "").map(s => s.output);
  const isClass = visData?.type === "class";

  function renderCanvas() {
    if (!visData) return null;
    const { type, data } = visData;
    switch (type) {
      case "tree": return <TreeRenderer data={data} step={currentStep} />;
      case "graph": return <GraphRenderer data={data} step={currentStep} />;
      case "stack": return <StackRenderer step={currentStep} />;
      case "queue": return <QueueRenderer step={currentStep} />;
      case "array": return <ArrayRenderer data={data} step={currentStep} />;
      case "linked_list": return <LinkedListRenderer step={currentStep} />;
      case "class": return <ClassRenderer data={data} />;
      case "loop": return <LoopRenderer step={currentStep} steps={steps} cur={cur} />;
      default: return <div style={{ color: T.text3, textAlign: "center", padding: "40px" }}>Unknown visualization type: {type}</div>;
    }
  }

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", paddingTop: "60px", position: "relative", zIndex: 1 }}>
      <div style={{ height: "52px", background: "rgba(8,6,20,0.98)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0, gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: visData ? T.success : T.text3, boxShadow: visData ? `0 0 8px ${T.success}` : "none" }} />
          <span style={{ fontSize: "11px", color: T.text2, letterSpacing: "0.12em", textTransform: "uppercase" }}>Code Visualizer</span>
          {visData && <span style={{ fontSize: "10px", color: T.text3, fontFamily: T.mono, background: "rgba(124,58,237,0.1)", border: `1px solid ${T.border}`, padding: "2px 8px", borderRadius: "4px" }}>{steps.length > 0 ? `${steps.length} steps` : "diagram"} · {visData.type} · {lang}</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: "rgba(15,12,35,0.9)", color: T.violet, border: `1px solid ${T.border}`, borderRadius: "6px", padding: "6px 10px", fontSize: "12px", fontFamily: T.mono }}>{LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}</select>
          <button onClick={handleVisualize} disabled={loading} style={{ padding: "8px 20px", borderRadius: "8px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", background: loading ? "rgba(20,15,45,0.9)" : T.grad, color: loading ? T.text3 : "#fff", border: "none", boxShadow: loading ? "none" : "0 0 20px rgba(99,60,255,0.4)", display: "flex", alignItems: "center", gap: "8px" }}>{loading ? <><span style={{ width: "10px", height: "10px", border: `2px solid ${T.text3}`, borderTop: `2px solid ${T.sky}`, borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />ANALYZING...</> : "◎  VISUALIZE"}</button>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ width: "30%", display: "flex", flexDirection: "column", borderRight: `1px solid ${T.border}` }}>
          <div style={{ padding: "8px 14px", background: "rgba(8,6,20,0.9)", borderBottom: `1px solid ${T.border}`, fontSize: "10px", color: T.text3, letterSpacing: "0.1em", textTransform: "uppercase" }}>Source Code</div>
          <div style={{ display: "flex", flex: 1, overflow: "auto", background: "rgba(5,4,15,0.97)" }}>
            <div style={{ width: "44px", minWidth: "44px", background: "rgba(10,8,25,0.8)", borderRight: `1px solid ${T.border}`, padding: "14px 0", userSelect: "none", flexShrink: 0 }}>
              {Array.from({ length: totalLines }, (_, i) => { const isActive = currentStep?.line === i + 1; return <div key={i} style={{ color: isActive ? T.violet : T.text3, fontSize: "12px", fontFamily: T.mono, lineHeight: "1.6", paddingRight: "8px", height: "19.2px", textAlign: "right", background: isActive ? "rgba(124,58,237,0.15)" : "transparent", fontWeight: isActive ? 700 : 400 }}>{i + 1}</div>; })}
            </div>
            <div style={{ flex: 1, position: "relative" }}>
              {currentStep?.line && <div style={{ position: "absolute", left: 0, right: 0, height: "19.2px", top: `${14 + (currentStep.line - 1) * 19.2}px`, background: "rgba(124,58,237,0.1)", borderLeft: `3px solid ${T.violet}`, pointerEvents: "none", zIndex: 1 }} />}
              <textarea ref={codeRef} value={code} onChange={e => setCode(e.target.value)} onKeyDown={handleTab} spellCheck={false} style={{ width: "100%", height: "100%", background: "transparent", color: T.text1, border: "none", outline: "none", resize: "none", padding: "14px 16px", fontSize: "12.5px", fontFamily: T.mono, lineHeight: "1.6", caretColor: T.sky, position: "relative", zIndex: 2 }} />
            </div>
          </div>
          <div style={{ height: "26px", background: "rgba(8,6,20,0.98)", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: "16px", padding: "0 14px" }}><span style={{ fontSize: "11px", color: T.text3 }}>Lines: {totalLines}</span><span style={{ fontSize: "11px", color: T.text3 }}>Lang: {lang}</span></div>
        </div>

        <div style={{ width: "25%", display: "flex", flexDirection: "column", borderRight: `1px solid ${T.border}`, background: "rgba(4,3,12,0.98)" }}>
          <div style={{ padding: "8px 14px", background: "rgba(8,6,20,0.9)", borderBottom: `1px solid ${T.border}`, fontSize: "10px", color: T.text3, letterSpacing: "0.1em", textTransform: "uppercase", flexShrink: 0 }}>{isClass ? "Class Diagram" : "Execution Steps"}</div>
          {!visData && !loading && !error && <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", opacity: 0.35 }}><div style={{ fontSize: "28px" }}>◎</div><div style={{ color: T.text3, fontSize: "11px", textAlign: "center", lineHeight: "1.9", fontFamily: T.mono }}>Paste code → click<br/><strong style={{ color: T.sky }}>◎ VISUALIZE</strong></div></div>}
          {loading && <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px" }}><div style={{ width: "36px", height: "36px", border: `2.5px solid rgba(20,15,45,0.9)`, borderTop: `2.5px solid ${T.violet}`, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /><div style={{ color: T.violet, fontSize: "11px", letterSpacing: "0.14em" }}>TRACING EXECUTION...</div></div>}
          {error && <div style={{ margin: "16px", background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "8px", padding: "12px 14px", color: "#f87171", fontSize: "12px" }}>⚠ {error}</div>}
          {!isClass && steps.length > 0 && !loading && <div ref={stepListRef} style={{ flex: 1, overflowY: "auto", padding: "8px" }}>{steps.map((step, i) => { const isActive = i === cur; const isDone = i < cur; return <div key={i} data-step={i} onClick={() => { stopPlay(); goTo(i); }} style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "10px 12px", borderRadius: "8px", marginBottom: "4px", cursor: "pointer", background: isActive ? "rgba(124,58,237,0.15)" : "transparent", border: isActive ? `1px solid ${T.border2}` : "1px solid transparent", transition: "all 0.18s" }}><div style={{ width: "24px", height: "24px", borderRadius: "50%", flexShrink: 0, background: isActive ? T.violet : isDone ? "rgba(32,217,160,0.15)" : "rgba(255,255,255,0.04)", border: isActive ? "none" : isDone ? "1px solid rgba(32,217,160,0.3)" : `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", color: isActive ? "#fff" : isDone ? T.success : T.text3 }}>{isDone ? "✓" : (step.step ?? i + 1)}</div><div style={{ flex: 1 }}><div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "3px", flexWrap: "wrap" }}>{step.line && <span style={{ fontSize: "9px", fontFamily: T.mono, color: isActive ? T.sky : T.text3, background: isActive ? "rgba(56,189,248,0.1)" : "rgba(255,255,255,0.04)", border: `1px solid ${isActive ? "rgba(56,189,248,0.25)" : T.border}`, padding: "1px 5px", borderRadius: "3px" }}>L{step.line}</span>}<span style={{ fontSize: "11px", color: isActive ? T.text1 : T.text2, lineHeight: "1.4" }}>{step.description}</span></div></div></div>; })}</div>}
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "rgba(4,3,12,0.99)", overflow: "hidden" }}>
          <div style={{ padding: "8px 14px", background: "rgba(8,6,20,0.9)", borderBottom: `1px solid ${T.border}`, fontSize: "10px", color: T.text3, letterSpacing: "0.1em", textTransform: "uppercase", flexShrink: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>Visualization</span>{visData && <span style={{ color: T.violet }}>{visData.title}</span>}</div>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {!visData && !loading && <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", opacity: 0.3 }}><div style={{ fontSize: "24px" }}>⬡</div><div style={{ fontSize: "11px", color: T.text3, textAlign: "center", lineHeight: "1.8", fontFamily: T.mono }}>Visualize code to see<br/>animated diagrams here</div></div>}
            {loading && <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ color: T.text3, fontSize: "11px", fontFamily: T.mono }}>BUILDING VISUALIZATION...</div></div>}
            {visData && !loading && <>
              <div style={{ padding: "20px", borderBottom: `1px solid ${T.border}`, minHeight: "280px", background: "rgba(0,0,0,0.2)" }}>{renderCanvas()}</div>
              {realConsoleOutput.length > 0 && <div style={{ padding: "16px", borderBottom: `1px solid ${T.border}`, background: "rgba(0,0,0,0.2)" }}><div style={{ fontSize: "9px", color: T.success, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}><span>📟 ACTUAL CONSOLE OUTPUT</span><span style={{ background: "rgba(32,217,160,0.1)", color: T.success, fontSize: "9px", padding: "1px 6px", borderRadius: "10px" }}>{realConsoleOutput.length}</span></div><div style={{ background: "rgba(0,0,0,0.6)", borderRadius: "8px", border: `1px solid ${T.border2}`, padding: "12px", maxHeight: "150px", overflowY: "auto" }}>{realConsoleOutput.map((out, i) => <div key={i} style={{ fontFamily: T.mono, fontSize: "11px", color: T.success, display: "flex", gap: "8px", marginBottom: "4px", borderBottom: i < realConsoleOutput.length - 1 ? `1px solid ${T.border}` : "none", paddingBottom: "4px" }}><span style={{ color: T.text3 }}>›</span><span>{out}</span></div>)}</div></div>}
              {!isClass && currentStep && <div style={{ padding: "16px" }}><div style={{ background: "rgba(124,58,237,0.08)", border: `1px solid ${T.border2}`, borderRadius: "10px", padding: "14px", marginBottom: "16px" }}><div style={{ fontSize: "9px", color: T.violet, letterSpacing: "0.12em", marginBottom: "8px" }}>Step {cur + 1} of {steps.length}</div><div style={{ fontSize: "13px", color: T.text1, lineHeight: "1.7" }}>{currentStep.description}</div></div>
              {currentStep.variables && Object.keys(currentStep.variables).length > 0 && <div style={{ marginBottom: "16px" }}><div style={{ fontSize: "9px", color: T.text3, letterSpacing: "0.12em", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>Variables<span style={{ background: "rgba(124,58,237,0.15)", color: T.violet, fontSize: "9px", padding: "1px 6px", borderRadius: "10px", border: `1px solid ${T.border}` }}>{Object.keys(currentStep.variables).length}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>{Object.entries(currentStep.variables).map(([k, v]) => { const changed = prevVars[k] !== undefined && JSON.stringify(prevVars[k]) !== JSON.stringify(v); return <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: "8px", background: changed ? "rgba(124,58,237,0.1)" : "rgba(12,10,30,0.8)", border: `1px solid ${changed ? T.border2 : T.border}` }}><span style={{ fontSize: "13px", color: T.sky, fontFamily: T.mono }}>{k}</span><span style={{ fontSize: "13px", color: "#fb923c", fontFamily: T.mono, fontWeight: "600" }}>{JSON.stringify(v)}</span></div>; })}</div></div>}
              {allOutputs.length > 0 && <div style={{ marginBottom: "16px" }}><div style={{ fontSize: "9px", color: T.text3, letterSpacing: "0.12em", marginBottom: "8px" }}>Step Output</div><div style={{ background: "rgba(0,0,0,0.4)", borderRadius: "8px", border: `1px solid ${T.border}`, padding: "10px" }}>{allOutputs.map((o, i) => <div key={i} style={{ fontFamily: T.mono, fontSize: "12px", color: T.success, display: "flex", gap: "6px", marginBottom: "4px" }}><span>›</span><span>{o}</span></div>)}</div></div>}</div>}
            </>}
          </div>
          {steps.length > 0 && !loading && <div style={{ padding: "10px 16px", borderTop: `1px solid ${T.border}`, background: "rgba(8,6,20,0.98)", display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
            <button onClick={() => { stopPlay(); goTo(0); }} disabled={cur <= 0} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(12,10,30,0.85)", border: `1px solid ${T.border}`, color: cur <= 0 ? T.text3 : T.text1, cursor: cur <= 0 ? "not-allowed" : "pointer" }}>⏮</button>
            <button onClick={() => { stopPlay(); goTo(cur - 1); }} disabled={cur <= 0} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(12,10,30,0.85)", border: `1px solid ${T.border}`, color: cur <= 0 ? T.text3 : T.text1, cursor: cur <= 0 ? "not-allowed" : "pointer" }}>◀</button>
            <button onClick={togglePlay} style={{ width: "34px", height: "34px", borderRadius: "8px", background: playing ? "rgba(168,85,247,0.3)" : "rgba(124,58,237,0.2)", border: `1px solid ${T.border2}`, color: T.violet, cursor: "pointer" }}>{playing ? "⏸" : "▶"}</button>
            <button onClick={() => { stopPlay(); goTo(cur + 1); }} disabled={cur >= steps.length - 1} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(12,10,30,0.85)", border: `1px solid ${T.border}`, color: cur >= steps.length - 1 ? T.text3 : T.text1, cursor: cur >= steps.length - 1 ? "not-allowed" : "pointer" }}>▶</button>
            <button onClick={() => { stopPlay(); goTo(steps.length - 1); }} disabled={cur >= steps.length - 1} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(12,10,30,0.85)", border: `1px solid ${T.border}`, color: cur >= steps.length - 1 ? T.text3 : T.text1, cursor: cur >= steps.length - 1 ? "not-allowed" : "pointer" }}>⏭</button>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "6px", height: "6px", borderRadius: "50%", background: playing ? T.violet : cur === steps.length - 1 ? T.success : T.text3, animation: playing ? "pulse 1s infinite" : "none" }} /><span style={{ fontSize: "10px", color: T.text3 }}>{playing ? "playing" : cur === steps.length - 1 ? "complete" : "paused"}</span></div>
          </div>}
        </div>
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
  });
  const onAuth = (u) => setUser(u);
  const onLogout = () => { localStorage.removeItem("token"); localStorage.removeItem("user"); setUser(null); setPage("home"); };

  return (
    <>
      <style>{CSS}</style>
      <MeshBg />
      <Navbar page={page} setPage={setPage} user={user} onLogout={onLogout} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "login" && <AuthPage type="login" setPage={setPage} onAuth={onAuth} />}
      {page === "signup" && <AuthPage type="signup" setPage={setPage} onAuth={onAuth} />}
      {page === "review" && <ReviewPage />}
      {page === "visualize" && <VisualizerPage />}
      {page === "profile" && user && <ProfilePage user={user} onAuth={onAuth} />}
      {page === "history" && user && <HistoryPage />}
    </>
  );
}