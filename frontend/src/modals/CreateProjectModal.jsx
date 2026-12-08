import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { api } from "../api/api";

export default function CreateProjectModal({ token, onClose, onCreated }) {
  const [form, setForm] = useState({ title: "", description: "", skills: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleField = key => e => setForm(prev => ({ ...prev, [key]: e.target.value }));

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose?.();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  async function create(e) {
    e?.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true); setErr("");
    try {
      await api("/projects", {
        method: "POST",
        body: JSON.stringify({
          title: form.title.trim(),
          description: form.description.trim(),
          skills: form.skills.split(",").map(s => s.trim()).filter(Boolean),
        }),
      }, token);
      onCreated();
      onClose();
    } catch (err) {
      setErr(err?.message || "Failed to create project. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,.35)", backdropFilter: "blur(3px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-project-title"
        onClick={e => e.stopPropagation()}
        className="anim-scalein"
        style={{
          background: "var(--surface)", borderRadius: "var(--r-lg)",
          width: "100%", maxWidth: 480, padding: 28,
          boxShadow: "var(--sh-lg)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <div>
            <h2 id="create-project-title" style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 700 }}>
              New Project
            </h2>
            <p style={{ fontSize: 13, color: "var(--t2)", marginTop: 3 }}>Share what you're building</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="dc-icon-btn">
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={create} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label htmlFor="project-title" style={{ fontSize: 13, fontWeight: 500, color: "var(--t2)", display: "block", marginBottom: 6 }}>
              Project Title <span aria-hidden="true" style={{ color: "var(--red)" }}>*</span>
            </label>
            <input
              id="project-title"
              placeholder="e.g. Open-source Kanban Board"
              value={form.title}
              onChange={handleField("title")}
              required
              maxLength={120}
              aria-required="true"
            />
          </div>

          <div>
            <label htmlFor="project-description" style={{ fontSize: 13, fontWeight: 500, color: "var(--t2)", display: "block", marginBottom: 6 }}>Description</label>
            <textarea
              id="project-description"
              rows={3}
              placeholder="What are you building? What problem does it solve?"
              value={form.description}
              onChange={handleField("description")}
              style={{ resize: "vertical" }}
              maxLength={2000}
            />
          </div>

          <div>
            <label htmlFor="project-skills" style={{ fontSize: 13, fontWeight: 500, color: "var(--t2)", display: "block", marginBottom: 6 }}>Skills Needed</label>
            <input id="project-skills" placeholder="React, Java, PostgreSQL (comma-separated)" value={form.skills} onChange={handleField("skills")} aria-describedby="project-skills-hint" />
            <p id="project-skills-hint" style={{ fontSize: 12, color: "var(--t3)", marginTop: 5 }}>Separate multiple skills with commas</p>
          </div>

          {err && (
            <div
              role="alert"
              style={{ padding: "9px 12px", background: "color-mix(in srgb, var(--red) 8%, transparent)", border: "1px solid color-mix(in srgb, var(--red) 25%, transparent)", borderRadius: "var(--r-sm)", fontSize: 13, color: "var(--red)" }}
            >
              {err}
            </div>
          )}

          <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1, padding: "10px 0", minHeight: 44, fontSize: 14, fontWeight: 500,
                background: "var(--surface-2)", color: "var(--t2)",
                borderRadius: "var(--r-sm)", border: "1px solid var(--border)",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !form.title.trim()}
              style={{
                flex: 2, padding: "10px 0", minHeight: 44, fontSize: 14, fontWeight: 600,
                background: loading || !form.title.trim() ? "var(--surface-2)" : "var(--accent)",
                color: loading || !form.title.trim() ? "var(--t3)" : "#fff", borderRadius: "var(--r-sm)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              }}
            >
              {loading && <Loader2 size={14} className="spin" aria-hidden="true" />}
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
