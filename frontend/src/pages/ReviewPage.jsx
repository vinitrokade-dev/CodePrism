import React, { useState } from "react";
import apiFetch from "../lib/api";

const COLORS = { primary: "#6366f1", bg: "#f9fafb", border: "#e5e7eb", dark: "#1f2937", gray: "#6b7280" };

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
      const data = await apiFetch("/api/ai/get-review", {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });
      if (!data.success) throw new Error(data.error || "Review failed");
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
    <div style={{ padding: "48px 24px", maxWidth: 820, margin: "0 auto" }}>
      <h1 style={{ fontSize: 30, fontWeight: 800, color: COLORS.dark, marginBottom: 6 }}>AI Code Review</h1>
      <p style={{ color: COLORS.gray, marginBottom: 28 }}>
        Describe or paste code — e.g. "Review this JavaScript function for bugs: function add(a,b){"{"}return a+b{"}"}"
      </p>

      <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
        <textarea
          rows={10}
          spellCheck={false}
          style={{
            width: "100%", fontFamily: "'Fira Code', monospace", fontSize: 13.5, lineHeight: 1.6,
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
            background: COLORS.primary, color: "#fff", fontWeight: 700, cursor: loading ? "wait" : "pointer",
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
        <div style={{ marginTop: 24, background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{
              fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999,
              background: "#eef2ff", color: COLORS.primary, textTransform: "uppercase",
            }}>
              {result.extension}
            </span>
            <button onClick={handleCopy} style={{
              padding: "5px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`,
              background: "#fff", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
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

// Splits AI response into text/code segments so code blocks render monospaced
// instead of the whole thing dumping as one flat wall of text.
function ReviewBody({ text }) {
  const parts = text.split(/```[\w]*\n?/);
  return (
    <div style={{ fontSize: 14.5, lineHeight: 1.7, color: COLORS.dark }}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre key={i} style={{
            background: "#0f172a", color: "#e2e8f0", padding: 14, borderRadius: 10,
            fontFamily: "'Fira Code', monospace", fontSize: 13, overflowX: "auto", margin: "12px 0",
          }}>
            {part}
          </pre>
        ) : (
          <p key={i} style={{ whiteSpace: "pre-wrap", margin: "8px 0" }}>{part}</p>
        )
      )}
    </div>
  );
}