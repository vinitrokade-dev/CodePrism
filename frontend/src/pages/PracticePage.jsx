import React from "react";
import { BarChart2, Link2, Layers, ListOrdered, TreePine, Share2, Target } from "lucide-react";

const COLORS = { primary: "#6366f1", bg: "#f9fafb", border: "#e5e7eb", dark: "#1f2937", gray: "#6b7280" };

const CATEGORIES = [
  { Icon: BarChart2, name: "Arrays & Strings", count: 24, color: "#7c3aed" },
  { Icon: Link2, name: "Linked Lists", count: 12, color: "#10b981" },
  { Icon: Layers, name: "Stacks", count: 10, color: "#6366f1" },
  { Icon: ListOrdered, name: "Queues", count: 8, color: "#f59e0b" },
  { Icon: TreePine, name: "Trees", count: 18, color: "#10b981" },
  { Icon: Share2, name: "Graphs", count: 15, color: "#3b82f6" },
];

export default function PracticePage({ setPage }) {
  return (
    <div style={{ padding: "0 24px 48px", maxWidth: 960, margin: "0 auto" }}>

      <div style={{
        display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap",
        padding: "48px 0 40px",
      }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px",
            background: "#fffbeb", borderRadius: 20, marginBottom: 16,
          }}>
            <span style={{ color: "#b45309", fontSize: 12, fontWeight: 700 }}>
              Coming soon
            </span>
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 800, color: COLORS.dark, marginBottom: 10, lineHeight: 1.15 }}>
            Practice problems, sharpen your DSA
          </h1>
          <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.7, marginBottom: 22 }}>
            A curated problem set covering every core data structure — with instant AI review on your solution
            and a one-click visualization of your approach. Launching soon.
          </p>
          <button
            onClick={() => setPage("visualize")}
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary}, #3b82f6)`,
              color: "#fff", padding: "12px 26px", borderRadius: 8,
              fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer",
            }}
          >
            Try the Visualizer instead →
          </button>
        </div>

        <div style={{ flex: 1, minWidth: 260, display: "flex", justifyContent: "center" }}>
          <div style={{
            background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16,
            padding: 32, boxShadow: "0 10px 30px rgba(0,0,0,0.06)", textAlign: "center", maxWidth: 300,
          }}>
            <Target size={40} color={COLORS.primary} strokeWidth={1.5} style={{ marginBottom: 14 }} />
            <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.dark, marginBottom: 4 }}>
              87
            </div>
            <div style={{ fontSize: 12.5, color: COLORS.gray, fontWeight: 600 }}>
              problems planned across 6 categories
            </div>
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 800, color: COLORS.dark, marginBottom: 16 }}>
        What's coming
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {CATEGORIES.map(({ Icon, name, count, color }, i) => (
          <div
            key={i}
            style={{
              background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12,
              padding: 20, opacity: 0.75,
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 10, background: `${color}15`,
              display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12,
            }}>
              <Icon size={20} color={color} strokeWidth={1.75} />
            </div>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: COLORS.dark, marginBottom: 4 }}>{name}</div>
            <div style={{ fontSize: 12.5, color: COLORS.gray }}>{count} problems</div>
          </div>
        ))}
      </div>
    </div>
  );
}