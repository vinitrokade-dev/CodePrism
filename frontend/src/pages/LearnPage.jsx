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
  Sparkles,
  Clock,
  Database,
  Lightbulb,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  Shapes,
  Code2,
  ChevronRight,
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
    <div style={{ minHeight: "calc(100vh - 60px)", background: COLORS.bg }}>
      {/* Hero banner */}
      <div style={{
        background: "linear-gradient(135deg, #7c3aed 0%, #3b82f6 60%, #06b6d4 100%)",
        padding: "56px 24px 64px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px",
            borderRadius: 999, background: "rgba(255,255,255,0.18)", marginBottom: 16,
          }}>
            <Sparkles size={14} color="#fff" />
            <span style={{ fontSize: 16, fontWeight: 700, color: "#fff", letterSpacing: 0.3 }}>
              {TOPICS.length} DATA STRUCTURES &amp; ALGORITHMS
            </span>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginBottom: 10 }}>Learn</h1>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 17, maxWidth: 620, lineHeight: 1.7 }}>
            Pick a data structure to see its definition, complexity, operations with code, a visual diagram, and real-world use cases.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 24px 56px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {TOPICS.map(({ key, Icon, name }) => {
            const c = learnContent[key];
            const topComplexity = c.complexity?.[0];
            const hasDeepDive = Boolean(c.beginnerExplanation);
            const defText = Array.isArray(c.definition) ? c.definition[0] : c.definition;
            return (
              <div
                key={key}
                onClick={() => onSelectTopic(key)}
                style={{
                  background: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  borderTop: `4px solid ${c.color}`,
                  borderRadius: 14,
                  padding: "24px 22px",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 14px 30px ${c.color}22`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {hasDeepDive && (
                  <div style={{
                    position: "absolute", top: 14, right: 14, display: "flex", alignItems: "center", gap: 4,
                    fontSize: 15, fontWeight: 700, color: "#f59e0b", background: "#fffbeb",
                    padding: "3px 8px", borderRadius: 999, border: "1px solid #fde68a",
                  }}>
                    <Sparkles size={11} /> Deep Dive
                  </div>
                )}

                <div style={{
                  width: 48, height: 48, borderRadius: 12, background: `${c.color}15`,
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
                }}>
                  <Icon size={24} color={c.color} strokeWidth={1.75} />
                </div>

                <h3 style={{ fontSize: 18, fontWeight: 800, color: COLORS.dark, marginBottom: 8 }}>
                  {name}
                </h3>
                <p style={{ fontSize: 16.5, color: COLORS.gray, lineHeight: 1.6, marginBottom: 16 }}>
                  {defText.length > 90 ? defText.slice(0, 90).trimEnd() + "…" : defText}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                  {topComplexity && (
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 700,
                      padding: "3px 9px", borderRadius: 999, background: `${c.color}12`, color: c.color,
                      fontFamily: "'Fira Code', monospace",
                    }}>
                      <Clock size={11} /> {topComplexity.time}
                    </span>
                  )}
                  <span style={{ fontSize: 14, color: COLORS.gray }}>
                    {c.operations.length} ops · {c.useCases.length} use cases
                  </span>
                </div>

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
  const { name, color, beginnerExplanation, definition, diagramSvg, extraDiagrams, complexity, space, operations, useCases, whenNot, advantages, disadvantages, variants } = content;
  const primaryComplexity = complexity?.[0];

  return (
    <div style={{ minHeight: "calc(100vh - 60px)", padding: "40px 24px 56px", background: COLORS.bg }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 18, fontSize: 15, color: COLORS.gray }}>
          <button
            onClick={onBack}
            style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", color: COLORS.gray, fontSize: 16.5, fontWeight: 600, padding: 0 }}
          >
            <ArrowLeft size={15} /> All topics
          </button>
          <ChevronRight size={13} style={{ opacity: 0.5 }} />
          <span style={{ fontWeight: 700, color }}>{name}</span>
        </div>

        <h1 style={{ fontSize: 36, fontWeight: 800, color: COLORS.dark, marginBottom: 18 }}>
          {name}
        </h1>

        {/* Quick stat strip */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
          {primaryComplexity && (
            <StatChip icon={<Clock size={14} />} label={primaryComplexity.op} value={primaryComplexity.time} color={color} />
          )}
          <StatChip icon={<Database size={14} />} label="Space" value={space} color={color} />
          <StatChip icon={<Code2 size={14} />} label="Operations" value={String(operations.length)} color={color} />
          <StatChip icon={<Lightbulb size={14} />} label="Use cases" value={String(useCases.length)} color={color} />
        </div>

        {beginnerExplanation && (
          <div style={{
            background: COLORS.white, border: `1px solid ${COLORS.border}`, borderLeft: `4px solid ${color}`, borderRadius: 14,
            padding: 26, marginBottom: 28,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16.5, fontWeight: 700, color, marginBottom: 14, letterSpacing: 0.5 }}>
              <Sparkles size={16} /> BEGINNER-FRIENDLY DEEP DIVE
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

        {Array.isArray(definition) ? (
          <ul style={{ paddingLeft: 0, listStyle: "none", margin: "0 0 32px" }}>
            {definition.map((point, i) => (
              <li key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10,
                fontSize: 17, lineHeight: 1.7, color: COLORS.dark,
              }}>
                <span style={{
                  flexShrink: 0, marginTop: 6, width: 7, height: 7, borderRadius: "50%",
                  background: color, display: "inline-block",
                }} />
                {point}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: 17, lineHeight: 1.8, color: COLORS.dark, marginBottom: 32 }}>
            {definition}
          </p>
        )}

        {diagramSvg && (
          <div style={{ marginBottom: 32 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700,
              color: COLORS.gray, marginBottom: 10, letterSpacing: 0.5,
            }}>
              <Shapes size={15} color={color} /> VISUAL OVERVIEW
            </div>
            <div style={{
              background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 14,
              padding: 24, display: "flex", justifyContent: "center",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              <div dangerouslySetInnerHTML={{ __html: diagramSvg }} />
            </div>
          </div>
        )}

        {extraDiagrams && extraDiagrams.map((d, i) => (
          <div key={i} style={{ marginBottom: 32 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700,
              color: COLORS.gray, marginBottom: 10, letterSpacing: 0.5,
            }}>
              <Shapes size={15} color={color} /> {d.caption?.toUpperCase() || "DIAGRAM"}
            </div>
            <div style={{
              background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 14,
              padding: 24, display: "flex", justifyContent: "center",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              <div dangerouslySetInnerHTML={{ __html: d.html }} />
            </div>
          </div>
        ))}

        {/* Complexity table */}
        <Section title="Time & Space Complexity" icon={<Clock size={16} color={color} />}>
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
        <Section title="Operations" icon={<Code2 size={16} color={color} />}>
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
                <div style={{
                  background: "#0f172a", borderRadius: 10, overflow: "hidden",
                }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6, padding: "6px 14px",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", display: "inline-block" }} />
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b", display: "inline-block" }} />
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
                    <span style={{ fontSize: 11, color: "#64748b", marginLeft: 6 }}>JavaScript</span>
                  </div>
                  <pre style={{
                    color: "#e2e8f0", padding: 14,
                    fontFamily: "'Fira Code', monospace", fontSize: 17.5, overflowX: "auto", margin: 0,
                  }}>
                    {op.code}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Advantages / Disadvantages */}
        {(advantages || disadvantages) && (
          <Section title="Advantages & Disadvantages" icon={<Shapes size={16} color={color} />}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {advantages && (
                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 17, fontWeight: 700, color: "#15803d", marginBottom: 10 }}>
                    <ThumbsUp size={15} /> ADVANTAGES
                  </div>
                  <ul style={{ paddingLeft: 18, margin: 0 }}>
                    {advantages.map((a, i) => (
                      <li key={i} style={{ fontSize: 16.5, lineHeight: 1.7, color: COLORS.dark, marginBottom: 6 }}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
              {disadvantages && (
                <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 17, fontWeight: 700, color: "#b91c1c", marginBottom: 10 }}>
                    <ThumbsDown size={15} /> DISADVANTAGES
                  </div>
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
          <Section title="Types & Variants" icon={<GitBranch size={16} color={color} />}>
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
        <Section title="Real-World Use Cases" icon={<Lightbulb size={16} color={color} />}>
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            {useCases.map((uc, i) => (
              <li key={i} style={{ fontSize: 17.5, lineHeight: 1.8, color: COLORS.dark, marginBottom: 8 }}>
                {uc}
              </li>
            ))}
          </ul>
        </Section>

        {/* When not to use */}
        <Section title="When Not To Use" icon={<AlertTriangle size={16} color="#d97706" />}>
          <div style={{
            background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10,
            padding: 16, fontSize: 17, lineHeight: 1.7, color: "#92400e",
          }}>
            {whenNot}
          </div>
        </Section>

        {/* CTA to visualizer */}
        <div style={{
          background: `linear-gradient(135deg, ${color}10, transparent)`,
          border: `1px solid ${COLORS.border}`, borderRadius: 14,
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

function StatChip({ icon, label, value, color }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 10,
      background: COLORS.white, border: `1px solid ${COLORS.border}`,
    }}>
      <span style={{ color }}>{icon}</span>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
        <span style={{ fontSize: 11, color: COLORS.gray, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.3 }}>{label}</span>
        <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.dark, fontFamily: "'Fira Code', monospace" }}>{value}</span>
      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 18, fontWeight: 800, color: COLORS.dark, marginBottom: 14 }}>
        {icon} {title}
      </h2>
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