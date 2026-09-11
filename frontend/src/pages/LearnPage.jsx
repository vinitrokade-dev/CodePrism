import React from "react";
import ReactMarkdown from "react-markdown";
import {
  BarChart2,
  Link2,
  Layers,
  ListOrdered,
  TreePine,
  Share2,
  ArrowLeft,
  ArrowRight,
  PlayCircle,
  Type,
  Hash,
  Repeat,
  GitBranch,
  ListTree,
  TrendingUp,
  Search,
  Route,
} from "lucide-react";
import learnContent from "../lib/learnContent";

const COLORS = {
  primary: "var(--c-primary)",
  bg: "var(--c-bg)",
  white: "var(--c-white)",
  border: "var(--c-border)",
  dark: "var(--c-dark)",
  gray: "var(--c-gray)",
  lightGray: "var(--c-light-gray)",
};

const TOPICS = [
  { key: "arrays", Icon: BarChart2, name: "Arrays" },
  { key: "linked_lists", Icon: Link2, name: "Linked Lists" },
  { key: "stacks", Icon: Layers, name: "Stacks" },
  { key: "queues", Icon: ListOrdered, name: "Queues" },
  { key: "trees", Icon: TreePine, name: "Trees" },
  { key: "graphs", Icon: Share2, name: "Graphs" },
  { key: "strings", Icon: Type, name: "Strings" },
  { key: "hashing", Icon: Hash, name: "Hashing" },
  { key: "recursion", Icon: Repeat, name: "Recursion" },
  { key: "backtracking", Icon: GitBranch, name: "Backtracking" },
  { key: "bst", Icon: ListTree, name: "Binary Search Tree" },
  { key: "heap", Icon: TrendingUp, name: "Heap / Priority Queue" },
  { key: "trie", Icon: Search, name: "Trie" },
  { key: "graph_algorithms", Icon: Route, name: "Graph Algorithms" },
];

export default function LearnPage({ topic, setPage, setLearnTopic }) {
  const goToTopic = (key) => {
    setLearnTopic(key);
  };

  const backToGrid = () => {
    setLearnTopic(null);
  };

  if (!topic || !learnContent[topic]) {
    return <LearnGrid onSelectTopic={goToTopic} />;
  }

  return (
    <TopicDetail
      topicKey={topic}
      content={learnContent[topic]}
      onBack={backToGrid}
      setPage={setPage}
    />
  );
}

// =========================================================================
// LANDING GRID — pick a structure to learn
// =========================================================================
function LearnGrid({ onSelectTopic }) {
  return (
    <div style={{ minHeight: "calc(100vh - 60px)", padding: "56px 24px", background: COLORS.bg }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h1 style={{ fontSize: 37, fontWeight: 800, color: COLORS.dark, marginBottom: 8 }}>Learn</h1>
        <p style={{ color: COLORS.gray, fontSize: 16.5, marginBottom: 36 }}>
          Pick a data structure to see its definition, complexity, operations with code, and real-world use cases.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {TOPICS.map(({ key, Icon, name }) => {
            const c = learnContent[key];
            return (
              <div
                key={key}
                onClick={() => onSelectTopic(key)}
                style={{
                  background: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 14,
                  padding: "26px 22px",
                  cursor: "pointer",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 12px 28px rgba(99,102,241,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Icon size={32} color={c.color} strokeWidth={1.75} />
                <h3 style={{ fontSize: 17, fontWeight: 800, color: COLORS.dark, margin: "14px 0 8px" }}>
                  {name}
                </h3>
                <p style={{ fontSize: 16.5, color: COLORS.gray, lineHeight: 1.6, marginBottom: 14 }}>
                  {c.definition.slice(0, 90)}…
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: c.color, fontSize: 17.5, fontWeight: 700 }}>
                  Learn more <ArrowRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// DETAIL VIEW — full theory for one data structure
// =========================================================================
function TopicDetail({ topicKey, content, onBack, setPage }) {
  const { name, color, beginnerExplanation, definition, diagramSvg, complexity, space, operations, useCases, whenNot, advantages, disadvantages, variants } = content;

  return (
    <div style={{ minHeight: "calc(100vh - 60px)", padding: "48px 24px", background: COLORS.bg }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <button
          onClick={onBack}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "transparent", color: COLORS.gray, fontSize: 16.5,
            fontWeight: 600, marginBottom: 20, padding: 0,
          }}
        >
          <ArrowLeft size={15} /> All topics
        </button>

        <h1 style={{ fontSize: 35, fontWeight: 800, color: COLORS.dark, marginBottom: 16 }}>
          {name}
        </h1>

        {beginnerExplanation && (
          <div style={{
            background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14,
            padding: 26, marginBottom: 28,
          }}>
            <div style={{ fontSize: 16.5, fontWeight: 700, color, marginBottom: 14, letterSpacing: 0.5 }}>
              BEGINNER-FRIENDLY DEEP DIVE
            </div>
            <div style={{ fontSize: 16.5, lineHeight: 1.85, color: COLORS.dark }}>
              <ReactMarkdown
                components={{
                  p: (props) => <p style={{ margin: "0 0 16px" }} {...props} />,
                  strong: (props) => <strong style={{ color, fontWeight: 700 }} {...props} />,
                }}
              >
                {beginnerExplanation}
              </ReactMarkdown>
            </div>
          </div>
        )}

        <p style={{ fontSize: 17, lineHeight: 1.8, color: COLORS.dark, marginBottom: 32 }}>
          {definition}
        </p>

        {diagramSvg && (
          <div style={{
            background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 14,
            padding: 24, marginBottom: 32, display: "flex", justifyContent: "center",
          }}>
            <div dangerouslySetInnerHTML={{ __html: diagramSvg }} />
          </div>
        )}

        {/* Complexity table */}
        <Section title="Time & Space Complexity">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr>
                  <th style={thStyle}>Operation</th>
                  <th style={thStyle}>Time Complexity</th>
                  <th style={thStyle}>Note</th>
                </tr>
              </thead>
              <tbody>
                {complexity.map((row, i) => (
                  <tr key={i}>
                    <td style={tdStyle}>{row.op}</td>
                    <td style={{ ...tdStyle, fontFamily: "'Fira Code', monospace", color, fontWeight: 700 }}>
                      {row.time}
                    </td>
                    <td style={{ ...tdStyle, color: COLORS.gray }}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 17.5, color: COLORS.gray, marginTop: 10 }}>
            <strong style={{ color: COLORS.dark }}>Space complexity:</strong> {space}
          </p>
        </Section>

        {/* Operations */}
        <Section title="Operations">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {operations.map((op, i) => (
              <div key={i} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                  <span style={{ fontSize: 17.5, fontWeight: 700, color: COLORS.dark }}>{op.name}</span>
                  <span style={{
                    fontSize: 17.5, fontWeight: 700, padding: "3px 10px", borderRadius: 999,
                    background: `${color}18`, color,
                  }}>
                    {op.complexity}
                  </span>
                </div>
                <pre style={{
                  background: "#0f172a", color: "#e2e8f0", padding: 14, borderRadius: 10,
                  fontFamily: "'Fira Code', monospace", fontSize: 17.5, overflowX: "auto", margin: 0,
                }}>
                  {op.code}
                </pre>
              </div>
            ))}
          </div>
        </Section>

        {/* Advantages / Disadvantages */}
        {(advantages || disadvantages) && (
          <Section title="Advantages & Disadvantages">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {advantages && (
                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "#15803d", marginBottom: 10 }}>ADVANTAGES</div>
                  <ul style={{ paddingLeft: 18, margin: 0 }}>
                    {advantages.map((a, i) => (
                      <li key={i} style={{ fontSize: 16.5, lineHeight: 1.7, color: COLORS.dark, marginBottom: 6 }}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
              {disadvantages && (
                <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: "#b91c1c", marginBottom: 10 }}>DISADVANTAGES</div>
                  <ul style={{ paddingLeft: 18, margin: 0 }}>
                    {disadvantages.map((d, i) => (
                      <li key={i} style={{ fontSize: 16.5, lineHeight: 1.7, color: COLORS.dark, marginBottom: 6 }}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Section>
        )}

        {/* Types & Variants */}
        {variants && (
          <Section title="Types & Variants">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {variants.map((v, i) => (
                <div key={i} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color, marginBottom: 4 }}>{v.name}</div>
                  <div style={{ fontSize: 16.5, color: COLORS.dark, lineHeight: 1.6 }}>{v.desc}</div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Use cases */}
        <Section title="Real-World Use Cases">
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            {useCases.map((uc, i) => (
              <li key={i} style={{ fontSize: 17.5, lineHeight: 1.8, color: COLORS.dark, marginBottom: 8 }}>
                {uc}
              </li>
            ))}
          </ul>
        </Section>

        {/* When not to use */}
        <Section title="When Not To Use">
          <div style={{
            background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10,
            padding: 16, fontSize: 17, lineHeight: 1.7, color: "#92400e",
          }}>
            {whenNot}
          </div>
        </Section>

        {/* CTA to visualizer */}
        <div style={{
          background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14,
          padding: 24, textAlign: "center", marginTop: 36,
        }}>
          <PlayCircle size={30} color={color} style={{ marginBottom: 10 }} />
          <p style={{ fontSize: 17.5, color: COLORS.dark, marginBottom: 14 }}>
            Want to see {name.toLowerCase()} in action, step by step?
          </p>
          <button
            onClick={() => setPage("visualize")}
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary}, #3b82f6)`,
              color: "#fff", padding: "10px 26px", borderRadius: 8,
              fontSize: 17, fontWeight: 700,
            }}
          >
            Try the Visualizer →
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 18, fontWeight: 800, color: COLORS.dark, marginBottom: 14 }}>{title}</h2>
      {children}
    </div>
  );
}

const thStyle = {
  textAlign: "left", padding: "10px 14px", background: COLORS.lightGray,
  border: `1px solid ${COLORS.border}`, fontWeight: 700, color: COLORS.dark, fontSize: 17.5,
};

const tdStyle = {
  padding: "10px 14px", border: `1px solid ${COLORS.border}`, color: COLORS.dark,
};