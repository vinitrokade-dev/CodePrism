import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import apiFetch from "../lib/api";

const COLORS = { primary: "var(--c-primary)", bg: "var(--c-bg)", border: "var(--c-border)", dark: "var(--c-dark)", gray: "var(--c-gray)" };

export default function ReviewPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleReview = async () => {
    if (!prompt.trim()) return setError("Paste some code or a prompt first");
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await apiFetch("/ai/get-review", {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });
      if (!data.success) throw new Error(data.error || data.message || "Review failed");
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.response);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ padding: "48px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <h1 style={{ fontSize: 35, fontWeight: 800, color: COLORS.dark, marginBottom: 6 }}>AI Code Review</h1>
      <p style={{ color: COLORS.gray, marginBottom: 28 }}>
        Describe or paste code — e.g. "Review this JavaScript function for bugs: function add(a,b){"{"}return a+b{"}"}"
      </p>

      <div style={{ background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
        <textarea
          rows={10}
          spellCheck={false}
          style={{
            width: "100%", fontFamily: "'Fira Code', monospace", fontSize: 17.5, lineHeight: 1.6,
            padding: 14, borderRadius: 10, border: `1px solid ${COLORS.border}`, background: "#0f172a",
            color: "#e2e8f0", resize: "vertical",
          }}
          placeholder="Paste your code or prompt here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          onClick={handleReview}
          disabled={loading}
          style={{
            marginTop: 14, padding: "10px 24px", borderRadius: 8, border: "none",
            background: COLORS.primary, color: "var(--c-white)", fontWeight: 700, cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "Reviewing…" : "Get Review"}
        </button>
      </div>

      {error && (
        <div style={{ marginTop: 16, padding: 12, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: 24, background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{
              fontSize: 16.5, fontWeight: 700, padding: "4px 10px", borderRadius: 999,
              background: "#eef2ff", color: COLORS.primary, textTransform: "uppercase",
            }}>
              {result.extension}
            </span>
            <button onClick={handleCopy} style={{
              padding: "5px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`,
              background: "var(--c-white)", fontSize: 16.5, fontWeight: 600, cursor: "pointer",
            }}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
          <ReviewBody text={result.response} />
        </div>
      )}
    </div>
  );
}

// Renders the AI's Markdown response as properly styled HTML instead of
// showing raw **, ##, | symbols. Code fences render monospaced; everything
// else uses a normal serif-ish reading font for a cleaner, less "dull" look.
function ReviewBody({ text }) {
  return (
    <div
      style={{
        fontSize: 17.5,
        lineHeight: 1.75,
        color: COLORS.dark,
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (props) => <h1 style={{ fontSize: 26, fontWeight: 800, margin: "18px 0 10px", fontFamily: "'Plus Jakarta Sans', sans-serif" }} {...props} />,
          h2: (props) => <h2 style={{ fontSize: 21, fontWeight: 800, margin: "18px 0 10px", fontFamily: "'Plus Jakarta Sans', sans-serif" }} {...props} />,
          h3: (props) => <h3 style={{ fontSize: 16.5, fontWeight: 700, margin: "16px 0 8px", fontFamily: "'Plus Jakarta Sans', sans-serif" }} {...props} />,
          p: (props) => <p style={{ margin: "10px 0" }} {...props} />,
          strong: (props) => <strong style={{ fontWeight: 700, color: COLORS.dark }} {...props} />,
          em: (props) => <em {...props} />,
          ul: (props) => <ul style={{ margin: "8px 0", paddingLeft: 22 }} {...props} />,
          ol: (props) => <ol style={{ margin: "8px 0", paddingLeft: 22 }} {...props} />,
          li: (props) => <li style={{ margin: "4px 0" }} {...props} />,
          hr: () => <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "18px 0" }} />,
          a: (props) => <a style={{ color: COLORS.primary }} {...props} />,
          code: ({ className, children, ...props }) => {
            const hasLanguageClass = /language-/.test(className || "");
            const hasNewline = String(children).includes("\n");
            const isBlock = hasLanguageClass || hasNewline;

            return isBlock ? (
              <pre
                style={{
                  background: "#0f172a",
                  color: "#e2e8f0",
                  padding: 14,
                  borderRadius: 10,
                  fontFamily: "'Fira Code', monospace",
                  fontSize: 17.5,
                  overflowX: "auto",
                  margin: "12px 0",
                }}
              >
                <code className={className} {...props}>{children}</code>
              </pre>
            ) : (
              <code
                style={{
                  background: "var(--c-light-gray)",
                  color: "#c026d3",
                  padding: "2px 6px",
                  borderRadius: 5,
                  fontFamily: "'Fira Code', monospace",
                  fontSize: "0.9em",
                }}
                {...props}
              >
                {children}
              </code>
            );
          },
          table: (props) => (
            <div style={{ overflowX: "auto", margin: "14px 0" }}>
              <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }} {...props} />
            </div>
          ),
          th: (props) => (
            <th
              style={{
                border: `1px solid ${COLORS.border}`,
                padding: "8px 12px",
                background: "var(--c-bg)",
                textAlign: "left",
                fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
              {...props}
            />
          ),
          td: (props) => (
            <td style={{ border: `1px solid ${COLORS.border}`, padding: "8px 12px", verticalAlign: "top" }} {...props} />
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}