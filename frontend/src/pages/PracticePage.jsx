import React, { useState } from "react";
import { BarChart2, Link2, Layers, ListOrdered, TreePine, Share2, Zap, PlayCircle } from "lucide-react";

const COLORS = { primary: "#6366f1", bg: "#f9fafb", border: "#e5e7eb", dark: "#1f2937", gray: "#6b7280" };

const DIFFICULTY_COLOR = { Easy: "#10b981", Medium: "#f59e0b", Hard: "#ef4444" };

const PROBLEMS = [
  { id: 1, category: "Arrays", Icon: BarChart2, color: "#7c3aed", difficulty: "Easy",
    title: "Two Sum",
    desc: "Given an array of integers and a target, return indices of the two numbers that add up to the target." },
  { id: 2, category: "Arrays", Icon: BarChart2, color: "#7c3aed", difficulty: "Medium",
    title: "Longest Consecutive Sequence",
    desc: "Find the length of the longest run of consecutive integers in an unsorted array, in O(n) time." },
  { id: 3, category: "Linked Lists", Icon: Link2, color: "#10b981", difficulty: "Easy",
    title: "Reverse a Linked List",
    desc: "Reverse a singly linked list in place, iteratively or recursively." },
  { id: 4, category: "Linked Lists", Icon: Link2, color: "#10b981", difficulty: "Medium",
    title: "Detect a Cycle",
    desc: "Determine whether a linked list contains a cycle using Floyd's tortoise-and-hare technique." },
  { id: 5, category: "Stacks", Icon: Layers, color: "#6366f1", difficulty: "Easy",
    title: "Valid Parentheses",
    desc: "Check whether a string of brackets is balanced and properly nested using a stack." },
  { id: 6, category: "Queues", Icon: ListOrdered, color: "#f59e0b", difficulty: "Medium",
    title: "Implement a Queue Using Two Stacks",
    desc: "Build a FIFO queue using only two stack instances and their push/pop operations." },
  { id: 7, category: "Trees", Icon: TreePine, color: "#10b981", difficulty: "Easy",
    title: "Binary Tree Inorder Traversal",
    desc: "Return the inorder traversal of a binary tree's node values." },
  { id: 8, category: "Trees", Icon: TreePine, color: "#10b981", difficulty: "Medium",
    title: "Validate a Binary Search Tree",
    desc: "Check whether a given binary tree satisfies the BST property at every node." },
  { id: 9, category: "Graphs", Icon: Share2, color: "#3b82f6", difficulty: "Medium",
    title: "Number of Islands",
    desc: "Count the number of connected land regions in a 2D grid using BFS or DFS." },
];

const CATEGORIES = ["All", "Arrays", "Linked Lists", "Stacks", "Queues", "Trees", "Graphs"];

export default function PracticePage({ setPage }) {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? PROBLEMS : PROBLEMS.filter((p) => p.category === filter);

  return (
    <div style={{ padding: "0 24px 48px", maxWidth: 960, margin: "0 auto" }}>

      <div style={{ padding: "48px 0 32px" }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, color: COLORS.dark, marginBottom: 10 }}>
          Practice Problems
        </h1>
        <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.7, maxWidth: 640 }}>
          Pick a problem, write your solution, then use <strong>AI Review</strong> for feedback or
          <strong> Visualize</strong> to watch your approach run step by step.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "7px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600,
              border: `1px solid ${filter === cat ? COLORS.primary : COLORS.border}`,
              background: filter === cat ? COLORS.primary : "#fff",
              color: filter === cat ? "#fff" : COLORS.dark,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map((p) => (
          <div
            key={p.id}
            style={{
              background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12,
              padding: 20, display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap",
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 10, background: `${p.color}15`,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <p.Icon size={20} color={p.color} strokeWidth={1.75} />
            </div>

            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.dark }}>{p.title}</h3>
                <span style={{
                  fontSize: 11, fontWeight: 700, padding: "2px 9px", borderRadius: 999,
                  background: `${DIFFICULTY_COLOR[p.difficulty]}15`, color: DIFFICULTY_COLOR[p.difficulty],
                }}>
                  {p.difficulty}
                </span>
                <span style={{ fontSize: 12, color: COLORS.gray }}>{p.category}</span>
              </div>
              <p style={{ fontSize: 13.5, color: COLORS.gray, lineHeight: 1.6 }}>{p.desc}</p>
            </div>

            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
              <button
                onClick={() => setPage("review")}
                style={{
                  display: "flex", alignItems: "center", gap: 6, padding: "8px 14px",
                  borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff",
                  fontSize: 12.5, fontWeight: 600, color: COLORS.dark,
                }}
              >
                <Zap size={14} /> AI Review
              </button>
              <button
                onClick={() => setPage("visualize")}
                style={{
                  display: "flex", alignItems: "center", gap: 6, padding: "8px 14px",
                  borderRadius: 8, border: "none", background: COLORS.primary,
                  fontSize: 12.5, fontWeight: 700, color: "#fff",
                }}
              >
                <PlayCircle size={14} /> Visualize
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
