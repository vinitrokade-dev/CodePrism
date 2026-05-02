import { useState, useRef } from "react";

const LANGUAGES = ["javascript", "python", "html", "css", "java", "typescript", "cpp", "sql", "bash", "json"];

function LineNumbers({ count }) {
  return (
    <div style={{
      width: "48px",
      minWidth: "48px",
      background: "#1a1a2e",
      borderRight: "1px solid #2a2a4a",
      padding: "16px 0",
      textAlign: "right",
      userSelect: "none",
      overflowY: "hidden",
    }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} style={{
          color: "#444466",
          fontSize: "13px",
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          lineHeight: "1.6",
          paddingRight: "12px",
          height: "20.8px",
        }}>
          {i + 1}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [code, setCode] = useState(`// Paste your code here and click Review\nfunction greet(name) {\n  console.log("Hello, " + name)\n}`);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("javascript");
  const [error, setError] = useState("");
  const textareaRef = useRef(null);

  const lineCount = code.split("\n").length;

  const handleTabKey = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + "  " + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        textareaRef.current.selectionStart = start + 2;
        textareaRef.current.selectionEnd = start + 2;
      }, 0);
    }
  };

  const handleReview = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setReview("");
    setError("");

    try {
      const prompt = `Review the following ${language} code. Give a detailed code review covering: bugs, improvements, best practices, performance, and readability. Format with clear sections.\n\nCode:\n${code}`;
      const res = await fetch(`http://localhost:3000/ai?prompt=${encodeURIComponent(prompt)}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setReview(data.response);
    } catch (err) {
      setError("Failed to connect to server. Make sure backend is running on port 3000.");
    } finally {
      setLoading(false);
    }
  };

  const formatReview = (text) => {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("##") || line.startsWith("**")) {
        return (
          <div key={i} style={{
            color: "#7dd3fc",
            fontWeight: "700",
            fontSize: "14px",
            marginTop: "16px",
            marginBottom: "6px",
            fontFamily: "'JetBrains Mono', monospace",
            borderBottom: "1px solid #1e3a5f",
            paddingBottom: "4px",
          }}>
            {line.replace(/#{1,3}\s?|\*\*/g, "")}
          </div>
        );
      }
      if (line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <div key={i} style={{
            color: "#cbd5e1",
            fontSize: "13px",
            lineHeight: "1.7",
            paddingLeft: "12px",
            display: "flex",
            gap: "8px",
          }}>
            <span style={{ color: "#38bdf8", flexShrink: 0 }}>›</span>
            <span>{line.slice(2)}</span>
          </div>
        );
      }
      if (line.trim() === "") return <div key={i} style={{ height: "8px" }} />;
      return (
        <div key={i} style={{
          color: "#94a3b8",
          fontSize: "13px",
          lineHeight: "1.7",
        }}>
          {line}
        </div>
      );
    });
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      background: "#0f0f1a",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      overflow: "hidden",
    }}>

      {/* Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        height: "52px",
        background: "#13131f",
        borderBottom: "1px solid #1e1e35",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "28px", height: "28px",
            background: "linear-gradient(135deg, #38bdf8, #818cf8)",
            borderRadius: "6px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "14px",
          }}>⚡</div>
          <span style={{ color: "#e2e8f0", fontSize: "14px", fontWeight: "700", letterSpacing: "0.05em" }}>
            CODE REVIEWER
          </span>
          <span style={{ color: "#334155", fontSize: "12px" }}>v1.0</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              background: "#1e1e35",
              color: "#7dd3fc",
              border: "1px solid #2a2a4a",
              borderRadius: "6px",
              padding: "5px 10px",
              fontSize: "12px",
              fontFamily: "inherit",
              cursor: "pointer",
              outline: "none",
            }}
          >
            {LANGUAGES.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          <button
            onClick={handleReview}
            disabled={loading}
            style={{
              background: loading ? "#1e2d40" : "linear-gradient(135deg, #0ea5e9, #6366f1)",
              color: loading ? "#4a6080" : "#fff",
              border: "none",
              borderRadius: "7px",
              padding: "7px 20px",
              fontSize: "12px",
              fontWeight: "700",
              fontFamily: "inherit",
              cursor: loading ? "not-allowed" : "pointer",
              letterSpacing: "0.08em",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "7px",
            }}
          >
            {loading ? (
              <>
                <span style={{
                  width: "10px", height: "10px",
                  border: "2px solid #4a6080",
                  borderTop: "2px solid #38bdf8",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "spin 0.8s linear infinite",
                }} />
                REVIEWING...
              </>
            ) : "▶ REVIEW CODE"}
          </button>
        </div>
      </div>

      {/* Main split panel */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* LEFT — Code Editor */}
        <div style={{
          width: "50%",
          display: "flex",
          flexDirection: "column",
          borderRight: "1px solid #1e1e35",
          overflow: "hidden",
        }}>
          {/* Editor tab bar */}
          <div style={{
            display: "flex",
            alignItems: "center",
            background: "#13131f",
            borderBottom: "1px solid #1e1e35",
            padding: "0 16px",
            height: "36px",
            gap: "6px",
          }}>
            <div style={{
              background: "#0f0f1a",
              border: "1px solid #1e1e35",
              borderBottom: "1px solid #0f0f1a",
              color: "#7dd3fc",
              fontSize: "11px",
              padding: "4px 14px",
              borderRadius: "4px 4px 0 0",
              marginBottom: "-1px",
            }}>
              main.{language === "javascript" ? "js" : language === "python" ? "py" : language === "typescript" ? "ts" : language === "cpp" ? "cpp" : language}
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                <div key={i} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />
              ))}
            </div>
          </div>

          {/* Editor area */}
          <div style={{ display: "flex", flex: 1, overflow: "auto", position: "relative" }}>
            <LineNumbers count={lineCount} />
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleTabKey}
              spellCheck={false}
              style={{
                flex: 1,
                background: "#0f0f1a",
                color: "#e2e8f0",
                border: "none",
                outline: "none",
                resize: "none",
                padding: "16px",
                fontSize: "13px",
                fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
                lineHeight: "1.6",
                caretColor: "#38bdf8",
                tabSize: 2,
              }}
            />
          </div>

          {/* Status bar */}
          <div style={{
            background: "#0a0a14",
            borderTop: "1px solid #1e1e35",
            padding: "4px 16px",
            display: "flex",
            gap: "16px",
            alignItems: "center",
          }}>
            <span style={{ color: "#334155", fontSize: "11px" }}>Lines: {lineCount}</span>
            <span style={{ color: "#334155", fontSize: "11px" }}>Lang: {language}</span>
            <span style={{ color: "#334155", fontSize: "11px" }}>UTF-8</span>
          </div>
        </div>

        {/* RIGHT — Review Panel */}
        <div style={{
          width: "50%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}>
          {/* Review tab bar */}
          <div style={{
            display: "flex",
            alignItems: "center",
            background: "#13131f",
            borderBottom: "1px solid #1e1e35",
            padding: "0 16px",
            height: "36px",
          }}>
            <div style={{
              color: "#818cf8",
              fontSize: "11px",
              padding: "4px 14px",
              background: "#0f0f1a",
              border: "1px solid #1e1e35",
              borderBottom: "1px solid #0f0f1a",
              borderRadius: "4px 4px 0 0",
              marginBottom: "-1px",
            }}>
              review.md
            </div>
          </div>

          {/* Review content */}
          <div style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 24px",
            background: "#0f0f1a",
          }}>
            {!review && !loading && !error && (
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: "12px",
                opacity: 0.4,
              }}>
                <div style={{ fontSize: "40px" }}>⚡</div>
                <div style={{ color: "#4a5568", fontSize: "13px", textAlign: "center" }}>
                  Write or paste your code on the left<br />then click <strong style={{ color: "#38bdf8" }}>▶ REVIEW CODE</strong>
                </div>
              </div>
            )}

            {loading && (
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: "16px",
              }}>
                <div style={{
                  width: "36px", height: "36px",
                  border: "3px solid #1e2d40",
                  borderTop: "3px solid #38bdf8",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }} />
                <div style={{ color: "#38bdf8", fontSize: "12px", letterSpacing: "0.1em" }}>
                  ANALYZING CODE...
                </div>
              </div>
            )}

            {error && (
              <div style={{
                background: "#1f0f0f",
                border: "1px solid #7f1d1d",
                borderRadius: "8px",
                padding: "16px",
                color: "#fca5a5",
                fontSize: "13px",
              }}>
                ⚠ {error}
              </div>
            )}

            {review && !loading && (
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{
                  color: "#38bdf8",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  marginBottom: "16px",
                  opacity: 0.7,
                }}>
                  ── REVIEW COMPLETE ──────────────────────
                </div>
                {formatReview(review)}
              </div>
            )}
          </div>

          {/* Review status bar */}
          <div style={{
            background: "#0a0a14",
            borderTop: "1px solid #1e1e35",
            padding: "4px 16px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}>
            <div style={{
              width: "6px", height: "6px",
              borderRadius: "50%",
              background: review ? "#22c55e" : loading ? "#f59e0b" : "#334155",
            }} />
            <span style={{ color: "#334155", fontSize: "11px" }}>
              {review ? "Review ready" : loading ? "Processing..." : "Awaiting review"}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow: hidden; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0f0f1a; }
        ::-webkit-scrollbar-thumb { background: #1e1e35; border-radius: 3px; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}