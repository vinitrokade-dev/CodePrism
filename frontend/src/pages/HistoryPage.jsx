import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import apiFetch from "../lib/api";

const COLORS = { primary: "#6366f1", bg: "#f9fafb", border: "#e5e7eb", dark: "#1f2937", gray: "#6b7280", red: "#ef4444" };

export default function HistoryPage() {
  const [reviews, setReviews] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchHistory = async (page = 1) => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch(`/profile/history?page=${page}&limit=10`);
      setReviews(data.reviews || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message || "Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(1);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review? This can't be undone.")) return;
    setDeletingId(id);
    try {
      await apiFetch(`/profile/review/${id}`, { method: "DELETE" });
      setReviews((prev) => prev.filter((r) => r._id !== id));
      setPagination((prev) => ({ ...prev, total: Math.max(0, prev.total - 1) }));
      if (expandedId === id) setExpandedId(null);
    } catch (err) {
      setError(err.message || "Failed to delete review");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) +
      " · " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div style={{ padding: "48px 24px", maxWidth: 820, margin: "0 auto" }}>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: COLORS.dark, marginBottom: 6 }}>Review History</h1>
      <p style={{ color: COLORS.gray, marginBottom: 28 }}>
        {pagination.total > 0
          ? `${pagination.total} code review${pagination.total === 1 ? "" : "s"} saved`
          : "Your past code reviews will show up here"}
      </p>

      {error && (
        <div style={{ marginBottom: 20, padding: 12, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626" }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ color: COLORS.gray, padding: "40px 0", textAlign: "center" }}>Loading…</div>
      ) : reviews.length === 0 ? (
        <div style={{
          background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14,
          padding: "60px 24px", textAlign: "center", color: COLORS.gray,
        }}>
          No reviews yet. Head to <strong>AI Review</strong> to get started.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {reviews.map((review) => {
            const isOpen = expandedId === review._id;
            const preview = (review.code || "").slice(0, 140);

            return (
              <div
                key={review._id}
                style={{
                  background: "#fff",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <div
                  onClick={() => setExpandedId(isOpen ? null : review._id)}
                  style={{
                    padding: "16px 20px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999,
                        background: "#eef2ff", color: COLORS.primary, textTransform: "uppercase",
                      }}>
                        {review.language || "txt"}
                      </span>
                      <span style={{ fontSize: 12.5, color: COLORS.gray }}>
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                    <div style={{
                      fontFamily: "'Fira Code', monospace",
                      fontSize: 13,
                      color: COLORS.dark,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>
                      {preview}{review.code?.length > 140 ? "…" : ""}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(review._id); }}
                      disabled={deletingId === review._id}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 6,
                        border: `1px solid ${COLORS.border}`,
                        background: "#fff",
                        color: COLORS.red,
                        fontSize: 12.5,
                        fontWeight: 600,
                        cursor: deletingId === review._id ? "wait" : "pointer",
                      }}
                    >
                      {deletingId === review._id ? "Deleting…" : "Delete"}
                    </button>
                    <span style={{ color: COLORS.gray, fontSize: 14, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
                      ▼
                    </span>
                  </div>
                </div>

                {isOpen && (
                  <div style={{ borderTop: `1px solid ${COLORS.border}`, padding: "20px" }}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.gray, marginBottom: 6, textTransform: "uppercase" }}>
                        Submitted code / prompt
                      </div>
                      <pre style={{
                        background: "#0f172a", color: "#e2e8f0", padding: 14, borderRadius: 10,
                        fontFamily: "'Fira Code', monospace", fontSize: 13, overflowX: "auto", margin: 0,
                        whiteSpace: "pre-wrap", wordBreak: "break-word",
                      }}>
                        {review.code}
                      </pre>
                    </div>

                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.gray, marginBottom: 6, textTransform: "uppercase" }}>
                        AI Review
                      </div>
                      <div style={{ fontSize: 14.5, lineHeight: 1.7, color: COLORS.dark, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            code: ({ className, children, ...props }) => {
                              const isBlock = /language-/.test(className || "") || String(children).includes("\n");
                              return isBlock ? (
                                <pre style={{ background: "#0f172a", color: "#e2e8f0", padding: 14, borderRadius: 10, fontFamily: "'Fira Code', monospace", fontSize: 13, overflowX: "auto", margin: "12px 0" }}>
                                  <code className={className} {...props}>{children}</code>
                                </pre>
                              ) : (
                                <code style={{ background: "#f1f5f9", color: "#c026d3", padding: "2px 6px", borderRadius: 5, fontFamily: "'Fira Code', monospace", fontSize: "0.9em" }} {...props}>
                                  {children}
                                </code>
                              );
                            },
                          }}
                        >
                          {review.review}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {pagination.totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 10, marginTop: 28 }}>
          <button
            onClick={() => fetchHistory(pagination.page - 1)}
            disabled={pagination.page <= 1}
            style={pageBtn(pagination.page <= 1)}
          >
            ◀ Prev
          </button>
          <span style={{ fontSize: 13.5, color: COLORS.gray, fontWeight: 600 }}>
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            onClick={() => fetchHistory(pagination.page + 1)}
            disabled={pagination.page >= pagination.totalPages}
            style={pageBtn(pagination.page >= pagination.totalPages)}
          >
            Next ▶
          </button>
        </div>
      )}
    </div>
  );
}

const pageBtn = (disabled) => ({
  padding: "8px 18px",
  borderRadius: 8,
  border: `1px solid ${COLORS.border}`,
  background: disabled ? "#f3f4f6" : "#fff",
  color: disabled ? COLORS.gray : COLORS.dark,
  fontWeight: 600,
  fontSize: 13,
  cursor: disabled ? "not-allowed" : "pointer",
});