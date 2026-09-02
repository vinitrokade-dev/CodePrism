import React, { useState, useEffect, useRef } from "react";
import { BarChart2, Link2, Layers, ListOrdered, TreePine, Share2 } from "lucide-react";
import apiFetch from "../lib/api";

const COLORS = { primary: "#6366f1", bg: "#f9fafb", border: "#e5e7eb", dark: "#1f2937", gray: "#6b7280" };

function detectLanguage(code) {
  const c = code.toLowerCase();
  if (c.includes("#include") || c.includes("std::") || c.includes("cout") || c.includes("cin")) return "cpp";
  if (c.includes("public class") || c.includes("system.out") || c.includes("public static void main")) return "java";
  if (c.includes("def ") && c.includes(":")) return "python";
  if (c.includes("interface ") || c.includes(": string") || c.includes(": number")) return "typescript";
  return "javascript";
}

export default function VisualizePage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  const steps = result?.steps || [];
  const step = steps[stepIdx];

  useEffect(() => {
    if (playing && stepIdx < steps.length - 1) {
      timerRef.current = setTimeout(() => setStepIdx((i) => i + 1), 900);
    } else {
      setPlaying(false);
    }
    return () => clearTimeout(timerRef.current);
  }, [playing, stepIdx, steps.length]);

  const handleVisualize = async () => {
    if (!code.trim()) return setError("Paste some code first");
    setLoading(true);
    setError("");
    setResult(null);
    setPlaying(false);
    try {
      const language = detectLanguage(code);
      const data = await apiFetch("/api/visualize", {
        method: "POST",
        body: JSON.stringify({ code, language }),
      });
      if (!data.success) throw new Error(data.message || "Visualization failed");
      setResult(data);
      setStepIdx(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "0 24px 48px", maxWidth: 960, margin: "0 auto" }}>

      <div style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap", padding: "48px 0 40px" }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "#eef2ff", borderRadius: 20, marginBottom: 16 }}>
            <span style={{ color: COLORS.primary, fontSize: 12, fontWeight: 700 }}>See your code come alive</span>
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 800, color: COLORS.dark, marginBottom: 10, lineHeight: 1.15 }}>
            Visualize any algorithm, step by step
          </h1>
          <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.7 }}>
            Paste in arrays, linked lists, stacks, queues, trees, or graphs — the language is detected
            automatically, and the AI breaks it down into an animated, step-through diagram.
          </p>
        </div>

        <div style={{ flex: 1, minWidth: 260, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 28, boxShadow: "0 10px 30px rgba(0,0,0,0.06)", width: "100%", maxWidth: 320 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.gray, marginBottom: 16, letterSpacing: 0.5 }}>
              STRUCTURES SUPPORTED
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
              {[
                { Icon: BarChart2, label: "Array", color: "#7c3aed" },
                { Icon: Link2, label: "Linked List", color: "#10b981" },
                { Icon: Layers, label: "Stack", color: "#6366f1" },
                { Icon: ListOrdered, label: "Queue", color: "#f59e0b" },
                { Icon: TreePine, label: "Tree", color: "#10b981" },
                { Icon: Share2, label: "Graph", color: "#3b82f6" },
              ].map(({ Icon, label, color }, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px" }}>
                    <Icon size={20} color={color} strokeWidth={1.75} />
                  </div>
                  <div style={{ fontSize: 10.5, color: COLORS.gray, fontWeight: 600 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <h1 style={{ fontSize: 30, fontWeight: 800, color: COLORS.dark, marginBottom: 6 }}>Code Visualizer</h1>
      <p style={{ color: COLORS.gray, marginBottom: 28 }}>Paste code, see it execute step by step.</p>

      <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
          <button
            onClick={handleVisualize}
            disabled={loading}
            style={{ padding: "8px 20px", borderRadius: 8, border: "none", background: COLORS.primary, color: "#fff", fontWeight: 700, cursor: loading ? "wait" : "pointer" }}
          >
            {loading ? "Analyzing…" : "Visualize"}
          </button>
        </div>

        <textarea
          rows={10}
          spellCheck={false}
          style={{ width: "100%", fontFamily: "'Fira Code', monospace", fontSize: 13.5, lineHeight: 1.6, padding: 14, borderRadius: 10, border: `1px solid ${COLORS.border}`, background: "#0f172a", color: "#e2e8f0", resize: "vertical" }}
          placeholder="Paste your code here — language is detected automatically..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>

      {error && (
        <div style={{ marginTop: 16, padding: 12, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: 28, background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: COLORS.dark }}>{result.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 13.5 }}>{result.description}</p>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#eef2ff", color: COLORS.primary, textTransform: "uppercase" }}>
              {result.type}
            </span>
          </div>

          {steps.length > 0 ? (
            <>
              <div style={{ background: COLORS.bg, borderRadius: 12, padding: 24, minHeight: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <StepVisual type={result.type} data={result.data} step={step} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16 }}>
                <button onClick={() => { setPlaying(false); setStepIdx((i) => Math.max(0, i - 1)); }} disabled={stepIdx === 0} style={navBtn}>◀ Prev</button>
                <button onClick={() => setPlaying((p) => !p)} disabled={stepIdx === steps.length - 1} style={{ ...navBtn, background: COLORS.primary, color: "#fff" }}>
                  {playing ? "Pause" : "▶ Auto-play"}
                </button>
                <button onClick={() => { setPlaying(false); setStepIdx((i) => Math.min(steps.length - 1, i + 1)); }} disabled={stepIdx === steps.length - 1} style={navBtn}>Next ▶</button>
                <span style={{ marginLeft: "auto", fontSize: 13, color: COLORS.gray, fontWeight: 600 }}>
                  Step {stepIdx + 1} of {steps.length}
                </span>
              </div>

              <p style={{ marginTop: 14, fontSize: 14.5, color: COLORS.dark }}>{step?.description}</p>

              {step?.variables && Object.keys(step.variables).length > 0 && (
                <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {Object.entries(step.variables).map(([k, v]) => (
                    <div key={k} style={{ background: "#f3f4f6", borderRadius: 8, padding: "6px 12px", fontSize: 12.5 }}>
                      <span style={{ color: COLORS.gray, fontWeight: 600 }}>{k}:</span>{" "}
                      <span style={{ color: COLORS.dark, fontWeight: 700 }}>{JSON.stringify(v)}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p style={{ color: COLORS.gray }}>No step data returned for this code.</p>
          )}

          {result.executionOutput?.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.gray, marginBottom: 6 }}>CONSOLE OUTPUT</div>
              <pre style={{ background: "#0f172a", color: "#a5f3fc", padding: 14, borderRadius: 10, fontSize: 13 }}>
                {result.executionOutput.join("\n")}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const navBtn = {
  padding: "7px 16px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
  background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer",
};

const ARRAY_TYPE_ALIASES = [
  "search", "binary_search", "binary search", "linear_search", "linear search",
  "two_pointer", "two pointer", "sliding_window", "sliding window",
  "set", "hash_set", "hash set", "unordered_set", "unordered set",
  "hash_table", "hash table", "hashmap", "hash_map", "hash map", "map",
  "dictionary", "unordered_map", "unordered map",
  "priority_queue", "priority queue", "heap", "min_heap", "min heap", "max_heap", "max heap",
  "matrix", "2d_array", "2d array", "grid", "string", "char_array", "char array", "substring",
];

const QUEUE_TYPE_ALIASES = ["deque", "double_ended_queue", "double ended queue", "circular_queue", "circular queue"];

const SET_LIKE_TYPES = [
  "set", "hash_set", "hash set", "unordered_set", "unordered set",
  "hash_table", "hash table", "hashmap", "hash_map", "hash map",
  "map", "dictionary", "unordered_map", "unordered map",
];

function detectRenderType(type, data, step) {
  const KNOWN = ["tree", "graph", "stack", "queue", "array", "linked_list", "class", "loop"];
  const t = (type || "").toLowerCase();

  if (KNOWN.includes(t)) return t;
  if (ARRAY_TYPE_ALIASES.includes(t)) return "array";
  if (QUEUE_TYPE_ALIASES.includes(t)) return "queue";

  if (step?.arrayState !== undefined) return "array";
  if (step?.stackState !== undefined) return "stack";
  if (step?.queueState !== undefined) return "queue";
  if (step?.visitedNodes !== undefined || step?.currentEdge !== undefined) return "graph";
  if (data?.nodes && data?.edges) return "tree";
  if (data?.nodes && step?.highlightId !== undefined) return "linked_list";

  return t || "loop";
}

function StepVisual({ type, data, step }) {
  if (!step) return null;

  const isSetLike = SET_LIKE_TYPES.includes((type || "").toLowerCase());
  type = detectRenderType(type, data, step);

  if (type === "array") {
    const arr = step.arrayState || data.initial;
    const pointers = step.pointers || {};

    const pointerMap = {};
    Object.entries(pointers).forEach(([label, idx]) => {
      if (!pointerMap[idx]) pointerMap[idx] = [];
      pointerMap[idx].push(label);
    });

    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {arr.map((val, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ height: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
              {pointerMap[i] && (
                <>
                  <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.primary, marginBottom: 1 }}>
                    {pointerMap[i].join(", ")}
                  </span>
                  <span style={{ fontSize: 16, color: COLORS.primary, lineHeight: 1 }}>▼</span>
                </>
              )}
            </div>

            <div style={{
              width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",
              background: step.highlightIndices?.includes(i) ? COLORS.primary : "#e5e7eb",
              color: step.highlightIndices?.includes(i) ? "#fff" : COLORS.dark,
              borderRadius: 8, fontWeight: 700, fontSize: 15, transition: "all 0.25s",
            }}>
              {val}
            </div>

            <div style={{ fontSize: 10.5, color: COLORS.gray, marginTop: 3 }}>{isSetLike ? "" : i}</div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "stack") {
    const stack = step.stackState || [];
    return (
      <div style={{ display: "flex", flexDirection: "column-reverse", gap: 6, width: 120 }}>
        {stack.map((val, i) => (
          <div key={i} style={{ padding: 10, background: "#818cf8", color: "#fff", borderRadius: 6, textAlign: "center", fontWeight: 700 }}>
            {val}
          </div>
        ))}
        {stack.length === 0 && <div style={{ color: COLORS.gray, fontSize: 13 }}>Stack empty</div>}
      </div>
    );
  }

  if (type === "queue") {
    const queue = step.queueState || [];
    return (
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {queue.map((val, i) => (
          <div key={i} style={{ padding: 10, background: "#f59e0b", color: "#fff", borderRadius: 6, fontWeight: 700 }}>
            {val}
          </div>
        ))}
        {queue.length === 0 && <div style={{ color: COLORS.gray, fontSize: 13 }}>Queue empty</div>}
      </div>
    );
  }

  if (type === "graph") {
    const { nodes = [], edges = [] } = data;
    const visited = step.visitedNodes || [];
    return (
      <svg viewBox="0 0 600 300" style={{ width: "100%" }}>
        {edges.map((e, i) => {
          const from = nodes.find((n) => n.id === e.from);
          const to = nodes.find((n) => n.id === e.to);
          if (!from || !to) return null;
          const active = step.currentEdge?.from === e.from && step.currentEdge?.to === e.to;
          return (
            <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke={active ? COLORS.primary : "#d1d5db"} strokeWidth={active ? 3 : 1.5} />
          );
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={20} fill={visited.includes(n.id) ? COLORS.primary : "#e5e7eb"} />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={visited.includes(n.id) ? "#fff" : COLORS.dark}>
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === "tree") {
    const { nodes = [], edges = [] } = data;
    return (
      <svg viewBox="0 0 600 220" style={{ width: "100%" }}>
        {edges.map((e, i) => {
          const from = nodes.find((n) => n.id === e.from);
          const to = nodes.find((n) => n.id === e.to);
          if (!from || !to) return null;
          return <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="#d1d5db" strokeWidth={1.5} />;
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={20} fill={step.highlightId === n.id ? COLORS.primary : "#e5e7eb"} />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={step.highlightId === n.id ? "#fff" : COLORS.dark}>
              {n.value}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === "linked_list") {
    const { nodes = [] } = data;
    return (
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
        {nodes.map((n, i) => (
          <React.Fragment key={n.id}>
            <div style={{ textAlign: "center" }}>
              {step.highlightId === n.id && (
                <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
                  {step.pointerLabel || "cur"}
                </div>
              )}
              <div style={{
                padding: "10px 16px", borderRadius: 8, fontWeight: 700,
                background: step.highlightId === n.id ? COLORS.primary : "#e5e7eb",
                color: step.highlightId === n.id ? "#fff" : COLORS.dark,
              }}>
                {n.value}
              </div>
            </div>
            {n.next !== null && n.next !== undefined && <span style={{ color: COLORS.gray, fontSize: 18 }}>→</span>}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", maxWidth: 420 }}>
      <div style={{ fontSize: 13, color: COLORS.gray, marginBottom: 8 }}>
        Diagram view isn't available for this pattern yet — following the execution flow instead:
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.dark }}>{step.description}</div>
    </div>
  );
}