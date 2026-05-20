import { useState, useRef, useEffect } from "react";

const T = {
  bg: "#05050f", bgCard: "rgba(12,10,30,0.85)", bgInput: "rgba(15,12,35,0.9)",
  border: "rgba(120,80,255,0.18)", border2: "rgba(120,80,255,0.38)",
  purple: "#7c3aed", violet: "#a855f7", blue: "#3b82f6", sky: "#38bdf8",
  text1: "#ede9fe", text2: "#a78bfa", text3: "#4c3d7a",
  mono: "'Fira Code','JetBrains Mono',monospace", sans: "'Outfit','Space Grotesk',sans-serif",
  grad: "linear-gradient(135deg,#6d28d9,#3b82f6)", gradText: "linear-gradient(90deg,#a78bfa,#38bdf8)",
};

const API = "http://localhost:3000";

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
  return (
    <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 40px",height:"60px",background:"rgba(5,5,15,0.85)",backdropFilter:"blur(20px)",borderBottom:`1px solid ${T.border}` }}>
      <div onClick={() => setPage("home")} style={{ display:"flex",alignItems:"center",gap:"10px",cursor:"pointer" }}>
        <div style={{ width:"32px",height:"32px",borderRadius:"8px",background:T.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"15px",fontWeight:"800" }}>⬡</div>
        <span style={{ fontSize:"18px",fontWeight:"800",letterSpacing:"0.06em",background:"linear-gradient(135deg,#a78bfa,#38bdf8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>CodePrism</span>
      </div>
      <div style={{ display:"flex",gap:"4px" }}>
        {[["home","Home"],["review","Review"],["visualize","Visualize"]].map(([p,l]) => (
          <button key={p} onClick={() => setPage(p)} style={{ padding:"6px 16px",borderRadius:"8px",fontSize:"13px",fontWeight:"600",background:page===p?"rgba(124,58,237,0.2)":"transparent",color:page===p?T.violet:T.text2,border:page===p?`1px solid ${T.border2}`:"1px solid transparent",transition:"all 0.2s" }}>{l}</button>
        ))}
      </div>
      <div style={{ display:"flex",gap:"10px",alignItems:"center" }}>
        {user ? (
          <>
            <span style={{ fontSize:"13px",color:T.text2 }}>👋 {user.name}</span>
            <button onClick={onLogout} style={{ padding:"7px 18px",borderRadius:"8px",fontSize:"13px",fontWeight:"600",background:"transparent",color:T.text2,border:`1px solid ${T.border2}` }}>Log out</button>
          </>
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

function FloatCodeWindow() {
const lines = [
  [["#c084fc","def "],["#38bdf8","find_sum"],["#94a3b8","(arr):"]],
  
  [["#94a3b8","  "],["#e2e8f0","total"],["#94a3b8"," = "],["#fb923c","0"]],
  
  [["#94a3b8","  "],["#c084fc","for "],["#e2e8f0","i "],["#c084fc","in "],["#38bdf8","range"],["#94a3b8","("],["#38bdf8","len"],["#94a3b8","(arr)):"]],
  
  [["#94a3b8","    "],["#e2e8f0","total "],["#94a3b8","+= arr[i]"]],
  
  [["#94a3b8","  "],["#c084fc","return "],["#e2e8f0","total"]],
  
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
    { icon:"◎",title:"Code Visualizer",desc:"Watch code execute step by step — variables, output, and flow animated live.",page:"visualize",live:true },
    { icon:"🔄",title:"Code Converter",desc:"Translate between languages — Python to JS, Java to Go, and more.",live:false },
    { icon:"📄",title:"Doc Generator",desc:"Auto-generate README, inline comments, and API docs from your codebase.",live:false },
    { icon:"🐛",title:"Debug Assistant",desc:"Paste your error, get root cause analysis and fix suggestions instantly.",live:false },
    { icon:"📋",title:"Review History",desc:"Save and revisit all past reviews. Track your code quality over time.",live:false },
  ];

  return (
    <div style={{ minHeight:"100vh",paddingTop:"60px",position:"relative",zIndex:1 }}>
      {/* HERO */}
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
            <button onClick={() => setPage("review")}
              style={{ padding:"13px 28px",borderRadius:"12px",fontSize:"15px",fontWeight:"700",background:T.grad,color:"#fff",border:"none",boxShadow:"0 0 32px rgba(99,60,255,0.5)",transition:"all 0.2s" }}
              onMouseEnter={e => { e.target.style.transform="translateY(-3px)"; e.target.style.boxShadow="0 8px 40px rgba(99,60,255,0.65)"; }}
              onMouseLeave={e => { e.target.style.transform="translateY(0)"; e.target.style.boxShadow="0 0 32px rgba(99,60,255,0.5)"; }}>
              Start Reviewing →
            </button>
            <button onClick={() => setPage("visualize")}
              style={{ padding:"13px 28px",borderRadius:"12px",fontSize:"15px",fontWeight:"600",background:"rgba(255,255,255,0.04)",color:T.text1,border:`1px solid ${T.border2}`,transition:"all 0.2s" }}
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

      {/* STATS */}
      <div style={{ display:"flex",justifyContent:"center",gap:"4rem",padding:"2.5rem 2rem",flexWrap:"wrap" }}>
        {[["2+","AI Tools Live"],["10+","Languages"],["100%","Free to start"],["0ms","Setup time"]].map(([n,l],i) => (
          <div key={i} style={{ textAlign:"center" }}>
            <div style={{ fontSize:"28px",fontWeight:"700",fontFamily:T.mono,background:T.gradText,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>{n}</div>
            <div style={{ fontSize:"11px",color:T.text3,marginTop:"4px",letterSpacing:"1px",textTransform:"uppercase" }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ height:"1px",background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.5) 30%,rgba(99,102,241,0.7) 50%,rgba(59,130,246,0.5) 70%,transparent)" }} />

      {/* FEATURES */}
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

      {/* HOW IT WORKS */}
      <div style={{ maxWidth:"1100px",margin:"0 auto",padding:"4rem 3rem" }}>
        <div style={{ fontSize:"11px",color:T.violet,letterSpacing:"2px",textTransform:"uppercase",marginBottom:"8px",fontFamily:T.mono }}>How it works</div>
        <h2 style={{ fontSize:"34px",fontWeight:"800",marginBottom:"8px" }}>Simple as 1–2–3</h2>
        <p style={{ fontSize:"14px",color:T.text2,marginBottom:"2.5rem" }}>No setup, no config — just paste and go.</p>
        {[["01","Paste your code","Drop in any snippet — JS, Python, Java, Go, Rust and more."],["02","Choose your tool","Code Review for quality check, or Visualizer for step-by-step execution."],["03","Get instant results","AI returns structured feedback in seconds. Copy, share, or save."]].map(([n,title,desc],i) => (
          <div key={i} style={{ display:"flex",gap:"1.5rem",padding:"1.4rem 0",borderBottom:i<2?"1px solid rgba(255,255,255,0.05)":"none" }}>
            <div style={{ width:"36px",height:"36px",flexShrink:0,borderRadius:"10px",background:"rgba(124,58,237,0.08)",border:"1px solid rgba(124,58,237,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"11px",color:T.violet,fontWeight:"700",fontFamily:T.mono }}>{n}</div>
            <div>
              <div style={{ fontSize:"15px",fontWeight:"700",marginBottom:"5px" }}>{title}</div>
              <div style={{ fontSize:"13px",color:T.text2,lineHeight:"1.7" }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ textAlign:"center",padding:"5rem 2rem 6rem",borderTop:`1px solid ${T.border}`,position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 50% at 50% 50%,rgba(124,58,237,0.1),transparent 70%)",pointerEvents:"none" }} />
        <div style={{ position:"relative",zIndex:1 }}>
          <h2 style={{ fontSize:"42px",fontWeight:"800",marginBottom:"12px",letterSpacing:"-1px" }}>Ready to <GradText>level up?</GradText></h2>
          <p style={{ color:T.text2,marginBottom:"2rem",fontSize:"15px" }}>Join thousands of developers shipping cleaner code.</p>
          <button onClick={() => setPage("signup")}
            style={{ padding:"14px 40px",borderRadius:"12px",fontSize:"15px",fontWeight:"700",background:T.grad,color:"#fff",border:"none",boxShadow:"0 0 40px rgba(99,60,255,0.5)",transition:"all 0.2s" }}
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
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally { setLoading(false); }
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
          <button onClick={handleSubmit} disabled={loading}
            style={{ width:"100%",padding:"13px",borderRadius:"10px",fontSize:"15px",fontWeight:"700",background:loading?"rgba(20,15,45,0.9)":T.grad,color:loading?T.text3:"#fff",border:"none",boxShadow:loading?"none":"0 0 24px rgba(99,60,255,0.4)",marginBottom:"20px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px" }}>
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

const LANGUAGES = ["javascript","python","typescript","java","html","css","cpp","sql","bash","json"];
const EXT_MAP = { javascript:"js",typescript:"ts",python:"py",cpp:"cpp",java:"java",html:"html",css:"css",sql:"sql",bash:"sh",json:"json" };

function ReviewPage() {
  const [code, setCode] = useState(`// Paste your code here and click Review\nfunction greet(name) {\n  console.log("Hello, " + name)\n}`);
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
          <button onClick={handleReview} disabled={loading}
            style={{ padding:"7px 18px",borderRadius:"7px",fontSize:"12px",fontWeight:"700",background:loading?"rgba(20,15,45,0.9)":T.grad,color:loading?T.text3:"#fff",border:"none",letterSpacing:"0.06em",display:"flex",alignItems:"center",gap:"7px",boxShadow:loading?"none":"0 0 16px rgba(99,60,255,0.4)" }}>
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

function VisualizerPage() {
  const [code, setCode] = useState(`for(let i = 0; i < 3; i++) {\n  console.log(i);\n}`);
  const [lang, setLang] = useState("javascript");
  const [steps, setSteps] = useState([]);
  const [cur, setCur] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [prevVars, setPrevVars] = useState({});
  const timerRef = useRef(null);
  const ref = useRef(null);
  const lines = code.split("\n").length;

  const handleTab = (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const s = e.target.selectionStart;
    const nc = code.substring(0,s)+"  "+code.substring(e.target.selectionEnd);
    setCode(nc);
    setTimeout(() => { ref.current.selectionStart=ref.current.selectionEnd=s+2; },0);
  };

  const stopPlay = () => { setPlaying(false); clearInterval(timerRef.current); };

  const handleVisualize = async () => {
    if (!code.trim()) return;
    stopPlay(); setSteps([]); setCur(-1); setPrevVars({}); setError(""); setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/api/visualize`, {
        method:"POST",
        headers:{"Content-Type":"application/json",...(token&&{Authorization:`Bearer ${token}`})},
        body:JSON.stringify({ code,language:lang }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setSteps(data.steps);
      setCur(0);
    } catch (err) {
      setError(err.message||"Failed to connect. Make sure backend is running.");
    } finally { setLoading(false); }
  };

  const goTo = (i) => {
    if (i<0||i>=steps.length) return;
    setPrevVars(steps[Math.max(0,i-1)]?.variables||{});
    setCur(i);
  };

  const togglePlay = () => {
    if (playing) { stopPlay(); return; }
    if (cur>=steps.length-1) goTo(0);
    setPlaying(true);
    timerRef.current = setInterval(() => {
      setCur(prev => { if (prev>=steps.length-1){stopPlay();return prev;} return prev+1; });
    }, 800);
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  const s = steps[cur];
  const outputs = steps.slice(0,cur+1).filter(st=>st.output!==null&&st.output!==undefined&&st.output!=="").map(st=>st.output);

  return (
    <div style={{ height:"100vh",display:"flex",flexDirection:"column",paddingTop:"60px",position:"relative",zIndex:1 }}>
      <div style={{ height:"48px",background:"rgba(8,6,20,0.95)",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",flexShrink:0 }}>
        <span style={{ fontSize:"12px",color:T.text2,fontFamily:T.mono,fontWeight:"600" }}>CODE VISUALIZER</span>
        <div style={{ display:"flex",alignItems:"center",gap:"10px" }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ background:"rgba(20,15,45,0.9)",color:T.violet,border:`1px solid ${T.border}`,borderRadius:"6px",padding:"5px 10px",fontSize:"12px",fontFamily:T.mono }}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={handleVisualize} disabled={loading}
            style={{ padding:"7px 18px",borderRadius:"7px",fontSize:"12px",fontWeight:"700",background:loading?"rgba(20,15,45,0.9)":T.grad,color:loading?T.text3:"#fff",border:"none",letterSpacing:"0.06em",display:"flex",alignItems:"center",gap:"7px",boxShadow:loading?"none":"0 0 16px rgba(99,60,255,0.4)" }}>
            {loading?(<><span style={{ width:"10px",height:"10px",border:`2px solid ${T.text3}`,borderTop:`2px solid ${T.sky}`,borderRadius:"50%",display:"inline-block",animation:"spin 0.8s linear infinite" }} />ANALYZING...</>):"◎ VISUALIZE"}
          </button>
        </div>
      </div>

      <div style={{ display:"flex",flex:1,overflow:"hidden" }}>
        <div style={{ width:"45%",display:"flex",flexDirection:"column",borderRight:`1px solid ${T.border}` }}>
          <div style={{ display:"flex",flex:1,overflow:"auto",background:"rgba(5,4,15,0.97)" }}>
            <div style={{ width:"40px",minWidth:"40px",background:"rgba(10,8,25,0.8)",borderRight:`1px solid ${T.border}`,padding:"14px 0",textAlign:"right",userSelect:"none" }}>
              {Array.from({length:lines},(_,i) => (
                <div key={i} style={{ color:s?.line===i+1?T.violet:T.text3,fontSize:"12px",fontFamily:T.mono,lineHeight:"1.6",paddingRight:"7px",height:"19.2px",background:s?.line===i+1?"rgba(124,58,237,0.1)":"transparent",transition:"all 0.2s" }}>{i+1}</div>
              ))}
            </div>
            <div style={{ flex:1,position:"relative" }}>
              {s?.line && <div style={{ position:"absolute",left:0,right:0,height:"19.2px",top:`${14+(s.line-1)*19.2}px`,background:"rgba(124,58,237,0.08)",borderLeft:`2px solid ${T.violet}`,pointerEvents:"none",transition:"top 0.25s cubic-bezier(0.4,0,0.2,1)" }} />}
              <textarea ref={ref} value={code} onChange={e => setCode(e.target.value)} onKeyDown={handleTab} spellCheck={false}
                style={{ width:"100%",height:"100%",background:"transparent",color:T.text1,border:"none",outline:"none",resize:"none",padding:"14px 16px",fontSize:"12.5px",fontFamily:T.mono,lineHeight:"1.6",caretColor:T.sky }} />
            </div>
          </div>
          <div style={{ height:"24px",background:"rgba(8,6,20,0.95)",borderTop:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:"14px",padding:"0 14px" }}>
            <span style={{ fontSize:"11px",color:T.text3,fontFamily:T.mono }}>Lines: {lines}</span>
            <span style={{ fontSize:"11px",color:T.text2,fontFamily:T.mono,marginLeft:"auto" }}>Write code → Visualize</span>
          </div>
        </div>

        <div style={{ width:"55%",display:"flex",flexDirection:"column",background:"rgba(4,3,12,0.98)" }}>
          {!steps.length&&!loading&&!error&&(<div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"16px",opacity:0.35 }}><div style={{ fontSize:"36px",animation:"float 3s ease-in-out infinite" }}>◎</div><div style={{ color:T.text3,fontSize:"12px",textAlign:"center",lineHeight:"1.8",fontFamily:T.mono }}>Write code on the left<br/>click <strong style={{ color:T.sky }}>◎ VISUALIZE</strong></div></div>)}
          {loading&&(<div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"16px" }}><div style={{ width:"40px",height:"40px",border:`2.5px solid rgba(20,15,45,0.9)`,borderTop:`2.5px solid ${T.violet}`,borderRadius:"50%",animation:"spin 0.8s linear infinite" }} /><div style={{ color:T.violet,fontSize:"11px",letterSpacing:"0.14em",fontFamily:T.mono }}>ANALYZING CODE...</div></div>)}
          {error&&<div style={{ margin:"20px",background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.25)",borderRadius:"8px",padding:"14px 16px",color:"#f87171",fontSize:"12.5px" }}>⚠ {error}</div>}

          {steps.length>0&&!loading&&(
            <div style={{ display:"flex",flexDirection:"column",flex:1,overflow:"hidden" }}>
              <div style={{ padding:"14px 16px",borderBottom:`1px solid ${T.border}`,minHeight:"72px",display:"flex",flexDirection:"column",justifyContent:"center",gap:"4px" }}>
                <div style={{ fontSize:"10px",color:T.text3,letterSpacing:"1px",textTransform:"uppercase",fontFamily:T.mono }}>Step {cur+1} of {steps.length}</div>
                <div style={{ fontSize:"12px",color:T.text1,fontFamily:T.mono,lineHeight:"1.6" }}>{s?.description}</div>
              </div>
              <div style={{ padding:"12px 16px",borderBottom:`1px solid ${T.border}` }}>
                <div style={{ fontSize:"10px",color:T.text3,letterSpacing:"1px",textTransform:"uppercase",fontFamily:T.mono,marginBottom:"8px" }}>Variables</div>
                <div style={{ display:"flex",flexWrap:"wrap",gap:"6px",minHeight:"26px" }}>
                  {s?.variables&&Object.keys(s.variables).length>0
                    ?Object.entries(s.variables).map(([k,v]) => {
                        const changed=prevVars[k]!==undefined&&JSON.stringify(prevVars[k])!==JSON.stringify(v);
                        return <div key={k} style={{ padding:"4px 10px",borderRadius:"8px",background:changed?"rgba(124,58,237,0.15)":"rgba(12,10,30,0.85)",border:`1px solid ${changed?T.border2:T.border}`,fontFamily:T.mono,fontSize:"11px",display:"flex",alignItems:"center",gap:"5px",transition:"all 0.3s" }}><span style={{ color:T.sky,fontWeight:"500" }}>{k}</span><span style={{ color:T.text3 }}>=</span><span style={{ color:"#fb923c" }}>{JSON.stringify(v)}</span></div>;
                      })
                    :<span style={{ fontSize:"11px",color:T.text3,fontFamily:T.mono }}>— no variables —</span>}
                </div>
              </div>
              <div style={{ padding:"12px 16px",borderBottom:`1px solid ${T.border}` }}>
                <div style={{ fontSize:"10px",color:T.text3,letterSpacing:"1px",textTransform:"uppercase",fontFamily:T.mono,marginBottom:"8px" }}>Console output</div>
                <div style={{ minHeight:"20px" }}>
                  {outputs.length>0
                    ?outputs.map((o,i) => <div key={i} style={{ fontFamily:T.mono,fontSize:"12px",color:"#20d9a0",display:"flex",alignItems:"center",gap:"5px",marginBottom:"3px" }}><span style={{ color:T.text3 }}>›</span>{o}</div>)
                    :<span style={{ fontSize:"11px",color:T.text3,fontFamily:T.mono }}>— no output yet —</span>}
                </div>
              </div>
              <div style={{ padding:"10px 16px" }}>
                <div style={{ height:"2px",background:"rgba(255,255,255,0.05)",borderRadius:"2px",marginBottom:"6px",overflow:"hidden" }}>
                  <div style={{ height:"100%",width:`${((cur+1)/steps.length)*100}%`,background:T.grad,borderRadius:"2px",transition:"width 0.3s ease" }} />
                </div>
                <div style={{ fontSize:"11px",color:T.text3,fontFamily:T.mono }}>{cur+1} / {steps.length} steps</div>
              </div>
              <div style={{ marginTop:"auto",padding:"10px 16px",borderTop:`1px solid ${T.border}`,background:"rgba(8,6,20,0.95)",display:"flex",alignItems:"center",gap:"6px" }}>
                {[["⏮",()=>goTo(0),cur===0],["◀",()=>goTo(cur-1),cur===0]].map(([icon,fn,dis],i) => (
                  <button key={i} onClick={fn} disabled={dis} style={{ width:"32px",height:"32px",borderRadius:"8px",background:"rgba(12,10,30,0.85)",border:`1px solid ${T.border}`,color:dis?T.text3:T.text1,cursor:dis?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"13px" }}>{icon}</button>
                ))}
                <button onClick={togglePlay}
                  style={{ width:"32px",height:"32px",borderRadius:"8px",background:"rgba(124,58,237,0.2)",border:`1px solid ${T.border2}`,color:T.violet,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"14px" }}>
                  {playing?"⏸":"▶"}
                </button>
                {[["▶",()=>goTo(cur+1),cur===steps.length-1],["⏭",()=>goTo(steps.length-1),cur===steps.length-1]].map(([icon,fn,dis],i) => (
                  <button key={i} onClick={fn} disabled={dis} style={{ width:"32px",height:"32px",borderRadius:"8px",background:"rgba(12,10,30,0.85)",border:`1px solid ${T.border}`,color:dis?T.text3:T.text1,cursor:dis?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"13px" }}>{icon}</button>
                ))}
                <span style={{ marginLeft:"auto",fontSize:"11px",color:T.text3,fontFamily:T.mono }}>{playing?"playing...":"paused"}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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
      {page==="home"      && <HomePage setPage={setPage} />}
      {page==="login"     && <AuthPage type="login" setPage={setPage} onAuth={onAuth} />}
      {page==="signup"    && <AuthPage type="signup" setPage={setPage} onAuth={onAuth} />}
      {page==="review"    && <ReviewPage />}
      {page==="visualize" && <VisualizerPage />}
    </>
  );
}