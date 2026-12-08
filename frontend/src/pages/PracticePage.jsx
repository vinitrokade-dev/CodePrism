import React, { useState } from "react";
import {
  BarChart2, Type, Layers, ListOrdered, Link2, TreePine, Share2,
  RotateCcw, Hash, Grid3x3, ArrowLeft, Play,
} from "lucide-react";
import practiceProblems from "../lib/practiceProblems";
import apiFetch from "../lib/api";

const COLORS = { primary: "var(--c-primary)", bg: "var(--c-bg)", border: "var(--c-border)", dark: "var(--c-dark)", gray: "var(--c-gray)" };
const DIFFICULTY_COLOR = { Easy: "#10b981", Medium: "#f59e0b", Hard: "#ef4444" };

const CATEGORY_ICON = {
  Arrays: BarChart2,
  Strings: Type,
  Stacks: Layers,
  Queues: ListOrdered,
  "Linked Lists": Link2,
  Trees: TreePine,
  Graphs: Share2,
  Recursion: RotateCcw,
  Hashing: Hash,
  "Dynamic Programming": Grid3x3,
};

const CATEGORY_COLOR = {
  Arrays: "#7c3aed",
  Strings: "#ec4899",
  Stacks: "#6366f1",
  Queues: "#f59e0b",
  "Linked Lists": "#10b981",
  Trees: "#059669",
  Graphs: "#3b82f6",
  Recursion: "#f97316",
  Hashing: "#14b8a6",
  "Dynamic Programming": "#d946ef",
};

const CATEGORIES = [
  "All", "Arrays", "Strings", "Stacks", "Queues", "Linked Lists",
  "Trees", "Graphs", "Recursion", "Hashing", "Dynamic Programming",
];

export default function PracticePage({ setPage }) {
  const [filter, setFilter] = useState("All");
  const [activeProblemId, setActiveProblemId] = useState(null);

  if (activeProblemId) {
    const problem = practiceProblems.find((p) => p.id === activeProblemId);
    return <ProblemDetail problem={problem} onBack={() => setActiveProblemId(null)} setPage={setPage} />;
  }

  const filtered = filter === "All" ? practiceProblems : practiceProblems.filter((p) => p.category === filter);

  return (
    <div style={{ padding: "0 24px 48px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ padding: "48px 0 32px" }}>
        <h1 style={{ fontSize: 37, fontWeight: 800, color: COLORS.dark, marginBottom: 10 }}>
          Practice Problems
        </h1>
        <p style={{ color: COLORS.gray, fontSize: 16.5, lineHeight: 1.7, maxWidth: 640 }}>
          Pick a problem, write your solution in the editor, and hit Run to test it against real cases.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "7px 16px", borderRadius: 999, fontSize: 17.5, fontWeight: 600,
              border: `1px solid ${filter === cat ? COLORS.primary : COLORS.border}`,
              background: filter === cat ? COLORS.primary : "var(--c-white)",
              color: filter === cat ? "var(--c-white)" : COLORS.dark,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map((p) => {
          const Icon = CATEGORY_ICON[p.category];
          const color = CATEGORY_COLOR[p.category];
          return (
            <div
              key={p.id}
              onClick={() => setActiveProblemId(p.id)}
              style={{
                background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 12,
                padding: 20, display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap",
                cursor: "pointer",
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {Icon && <Icon size={20} color={color} strokeWidth={1.75} />}
              </div>

              <div style={{ flex: 1, minWidth: 220 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: 17.5, fontWeight: 700, color: COLORS.dark }}>{p.title}</h3>
                  <span style={{ fontSize: 17, fontWeight: 700, padding: "2px 9px", borderRadius: 999, background: `${DIFFICULTY_COLOR[p.difficulty]}15`, color: DIFFICULTY_COLOR[p.difficulty] }}>
                    {p.difficulty}
                  </span>
                  <span style={{ fontSize: 16.5, color: COLORS.gray }}>{p.category}</span>
                </div>
                <p style={{ fontSize: 16.5, color: COLORS.gray, lineHeight: 1.6 }}>
                  {p.statement.slice(0, 110)}…
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProblemDetail({ problem, onBack, setPage }) {
  const [code, setCode] = useState(problem.starterCode);
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState("");
  const [results, setResults] = useState(null);
  const [consoleOutput, setConsoleOutput] = useState([]);
  const [customInput, setCustomInput] = useState("");
  const [customResult, setCustomResult] = useState(null);
  const [customError, setCustomError] = useState("");
  const [customRunning, setCustomRunning] = useState(false);

  const handleRun = async () => {
    setRunning(true);
    setRunError("");
    setResults(null);
    setConsoleOutput([]);
    try {
      const data = await apiFetch("/practice/run", {
        method: "POST",
        body: JSON.stringify({
          code,
          functionName: problem.functionName,
          testCases: problem.testCases,
        }),
      });
      if (data.error) {
        setRunError(data.error);
      } else {
        setResults(data.results);
        setConsoleOutput(data.consoleOutput || []);
      }
    } catch (err) {
      setRunError(err.message || "Failed to run code");
    } finally {
      setRunning(false);
    }
  };

  const handleCustomRun = async () => {
    setCustomRunning(true);
    setCustomError("");
    setCustomResult(null);
    try {
      let parsedInput;
      try {
        parsedInput = JSON.parse(customInput);
      } catch {
        throw new Error('Enter valid JSON args, e.g. [[2,7,11,15], 9]');
      }
      if (!Array.isArray(parsedInput)) {
        throw new Error("Input must be an array of arguments, e.g. [[2,7,11,15], 9]");
      }

      const data = await apiFetch("/practice/run", {
        method: "POST",
        body: JSON.stringify({
          code,
          functionName: problem.functionName,
          testCases: [{ input: parsedInput }],
        }),
      });
      if (data.error) {
        setCustomError(data.error);
      } else {
        setCustomResult(data.results[0]);
      }
    } catch (err) {
      setCustomError(err.message || "Failed to run custom input");
    } finally {
      setCustomRunning(false);
    }
  };

  const passedCount = results?.filter((r) => r.passed).length || 0;

  return (
    <div style={{ padding: "32px 24px 48px", maxWidth: 1200, margin: "0 auto" }}>
      <button
        onClick={onBack}
        style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", color: COLORS.gray, fontSize: 16.5, fontWeight: 600, marginBottom: 18, padding: 0 }}
      >
        <ArrowLeft size={15} /> All problems
      </button>

      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 320 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: COLORS.dark }}>{problem.title}</h1>
            <span style={{ fontSize: 17.5, fontWeight: 700, padding: "3px 10px", borderRadius: 999, background: `${DIFFICULTY_COLOR[problem.difficulty]}15`, color: DIFFICULTY_COLOR[problem.difficulty] }}>
              {problem.difficulty}
            </span>
          </div>

          <p style={{ fontSize: 17.5, lineHeight: 1.8, color: COLORS.dark, marginBottom: 24 }}>
            {problem.statement}
          </p>

          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 16.5, fontWeight: 700, color: COLORS.dark, marginBottom: 10 }}>Examples</h3>
            {problem.examples.map((ex, i) => (
              <div key={i} style={{ background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 14, marginBottom: 10, fontFamily: "'Fira Code', monospace", fontSize: 13 }}>
                <div><strong>Input:</strong> {ex.input}</div>
                <div><strong>Output:</strong> {ex.output}</div>
                {ex.explanation && <div style={{ color: COLORS.gray, marginTop: 4 }}>{ex.explanation}</div>}
              </div>
            ))}
          </div>

          <div>
            <h3 style={{ fontSize: 16.5, fontWeight: 700, color: COLORS.dark, marginBottom: 10 }}>Constraints</h3>
            <ul style={{ paddingLeft: 18, margin: 0 }}>
              {problem.constraints.map((c, i) => (
                <li key={i} style={{ fontSize: 17.5, color: COLORS.gray, marginBottom: 4, fontFamily: "'Fira Code', monospace" }}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 340 }}>
          <div style={{ background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 17, fontWeight: 700, color: COLORS.gray }}>SOLUTION (JavaScript)</span>
              <button
                onClick={handleRun}
                disabled={running}
                style={{
                  display: "flex", alignItems: "center", gap: 6, padding: "7px 16px", borderRadius: 8,
                  border: "none", background: COLORS.primary, color: "var(--c-white)", fontSize: 17.5, fontWeight: 700,
                  cursor: running ? "wait" : "pointer",
                }}
              >
                <Play size={13} /> {running ? "Running…" : "Run"}
              </button>
            </div>

            <textarea
              rows={12}
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{
                width: "100%", fontFamily: "'Fira Code', monospace", fontSize: 17.5, lineHeight: 1.6,
                padding: 14, borderRadius: 10, border: `1px solid ${COLORS.border}`, background: "#0f172a",
                color: "#e2e8f0", resize: "vertical",
              }}
            />
          </div>

          {runError && (
            <div style={{ marginTop: 14, padding: 12, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626", fontSize: 13 }}>
              {runError}
            </div>
          )}

          {results && (
            <div style={{ marginTop: 14, background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16 }}>
              <div style={{
                fontSize: 17, fontWeight: 700, marginBottom: 12,
                color: passedCount === results.length ? "#15803d" : COLORS.dark,
              }}>
                {passedCount} / {results.length} test cases passed
              </div>

              {results.map((r, i) => (
                <div key={i} style={{
                  padding: 10, borderRadius: 8, marginBottom: 8, fontSize: 17, fontFamily: "'Fira Code', monospace",
                  background: r.passed ? "#f0fdf4" : "#fef2f2",
                  border: `1px solid ${r.passed ? "#bbf7d0" : "#fecaca"}`,
                }}>
                  <div style={{ fontWeight: 700, color: r.passed ? "#15803d" : "#b91c1c", marginBottom: 4 }}>
                    {r.passed ? "✓ Passed" : "✗ Failed"} — Test {i + 1}
                  </div>
                  <div>Input: {JSON.stringify(r.input)}</div>
                  <div>Expected: {JSON.stringify(r.expected)}</div>
                  {!r.passed && <div>Got: {r.error ? `Error — ${r.error}` : JSON.stringify(r.actual)}</div>}
                </div>
              ))}

              {consoleOutput.length > 0 && (
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.gray, marginBottom: 6 }}>CONSOLE OUTPUT</div>
                  <pre style={{ background: "#0f172a", color: "#a5f3fc", padding: 10, borderRadius: 8, fontSize: 12 }}>
                    {consoleOutput.join("\n")}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Custom test input */}
          <div style={{ marginTop: 14, background: "var(--c-white)", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.gray, marginBottom: 8 }}>
              TRY YOUR OWN INPUT
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={`e.g. ${JSON.stringify(problem.testCases[0].input)}`}
                style={{
                  flex: 1, padding: "9px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
                  fontFamily: "'Fira Code', monospace", fontSize: 17,
                }}
              />
              <button
                onClick={handleCustomRun}
                disabled={customRunning || !customInput.trim()}
                style={{
                  padding: "9px 18px", borderRadius: 8, border: "none", background: COLORS.dark,
                  color: "var(--c-white)", fontSize: 17, fontWeight: 700, cursor: customRunning ? "wait" : "pointer",
                }}
              >
                {customRunning ? "Running…" : "Test"}
              </button>
            </div>
            <div style={{ fontSize: 17.5, color: COLORS.gray, marginBottom: 8 }}>
              Enter arguments as a JSON array — one entry per function parameter.
            </div>

            {customError && (
              <div style={{ padding: 10, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626", fontSize: 12.5 }}>
                {customError}
              </div>
            )}

            {customResult && !customError && (
              <div style={{ padding: 10, background: customResult.error ? "#fef2f2" : "#f0fdf4", border: `1px solid ${customResult.error ? "#fecaca" : "#bbf7d0"}`, borderRadius: 8, fontSize: 17, fontFamily: "'Fira Code', monospace" }}>
                {customResult.error ? (
                  <span style={{ color: "#b91c1c" }}>Error: {customResult.error}</span>
                ) : (
                  <span style={{ color: "#15803d" }}>Output: {JSON.stringify(customResult.actual)}</span>
                )}
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <button
              onClick={() => setPage("review")}
              style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "var(--c-white)", fontSize: 17, fontWeight: 600, color: COLORS.dark }}
            >
              Get AI Review
            </button>
            <button
              onClick={() => setPage("visualize")}
              style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: COLORS.primary, color: "var(--c-white)", fontSize: 17, fontWeight: 700 }}
            >
              Visualize Approach
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}