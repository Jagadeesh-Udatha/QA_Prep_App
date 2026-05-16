// components/NotesView.tsx
"use client";
import React, { useEffect, useState } from "react";
import { Plus, Trash2, X, Save, LogIn } from "lucide-react";

type Note = {
  id: string;
  title: string;
  body: string;
  module?: "manual" | "api" | "automation" | "general";
  createdAt: number;
  updatedAt: number;
};

export default function NotesView({
  user,
  onLoginClick
}: {
  user: { id: string; email: string } | null;
  onLoginClick: () => void;
}) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [editor, setEditor] = useState<Partial<Note> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) loadNotes();
    else setNotes([]);
  }, [user]);

  const loadNotes = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/notes");
      const data = await res.json();
      if (res.ok) setNotes(data.notes ?? []);
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    if (!editor) return;
    if (!editor.title?.trim() || !editor.body?.trim()) {
      setError("Title and body cannot be empty.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editor.id,
          title: editor.title,
          body: editor.body,
          module: editor.module ?? "general"
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save.");
        return;
      }
      setEditor(null);
      await loadNotes();
    } catch (e: any) {
      setError(e.message ?? "Network error.");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this note?")) return;
    setLoading(true);
    try {
      await fetch(`/api/notes?id=${id}`, { method: "DELETE" });
      await loadNotes();
    } finally {
      setLoading(false);
    }
  };

  // ============ NOT LOGGED IN ============
  if (!user) {
    return (
      <div className="empty" style={{ paddingTop: 40 }}>
        <span className="big-emoji">📝</span>
        <h3
          style={{
            fontFamily: "Fraunces,serif",
            fontSize: 22,
            margin: "8px 0",
            color: "var(--ink)",
            fontStyle: "normal"
          }}
        >
          Your personal QA journal
        </h3>
        <p style={{ maxWidth: 480, margin: "0 auto 22px" }}>
          Save anything you learn — interview tips, code snippets, things to revisit. Log in to keep
          your notes safe and synced.
        </p>
        <button className="nav-btn flip-btn" onClick={onLoginClick}>
          <LogIn size={15} /> Log in to start writing
        </button>
      </div>
    );
  }

  // ============ EDITOR ============
  if (editor) {
    return (
      <div>
        <div className="notes-toolbar">
          <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 22, margin: 0 }}>
            {editor.id ? "Edit note" : "New note"}
          </h3>
          <button className="nav-btn" onClick={() => setEditor(null)}>
            <X size={15} /> Cancel
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="form-field">
          <label>Title</label>
          <input
            value={editor.title ?? ""}
            onChange={(e) => setEditor({ ...editor, title: e.target.value })}
            placeholder="e.g., 'STLC phases I keep forgetting'"
          />
        </div>

        <div className="form-field">
          <label>Module</label>
          <select
            value={editor.module ?? "general"}
            onChange={(e) =>
              setEditor({ ...editor, module: e.target.value as Note["module"] })
            }
            style={{
              width: "100%",
              padding: "10px 14px",
              border: "1px solid var(--line)",
              borderRadius: 10,
              background: "var(--bg)",
              color: "var(--ink)",
              fontFamily: "Newsreader, serif",
              fontSize: 15
            }}
          >
            <option value="general">General</option>
            <option value="manual">Manual Testing</option>
            <option value="api">API Testing</option>
            <option value="automation">Automation Testing</option>
          </select>
        </div>

        <div className="form-field">
          <label>Content</label>
          <textarea
            rows={12}
            value={editor.body ?? ""}
            onChange={(e) => setEditor({ ...editor, body: e.target.value })}
            placeholder="Write anything — notes, code snippets, links, interview tips…"
            style={{ resize: "vertical", minHeight: 200 }}
          />
        </div>

        <button className="btn-primary" onClick={save} disabled={loading}>
          {loading ? "Saving…" : (
            <>
              <Save size={15} style={{ verticalAlign: -2, marginRight: 6 }} />
              Save note
            </>
          )}
        </button>
      </div>
    );
  }

  // ============ LIST ============
  return (
    <div>
      <div className="notes-toolbar">
        <div style={{ color: "var(--ink-soft)", fontSize: 14 }}>
          {notes.length === 0
            ? "You haven't written any notes yet."
            : `${notes.length} note${notes.length === 1 ? "" : "s"}`}
        </div>
        <button
          className="nav-btn flip-btn"
          onClick={() => setEditor({ title: "", body: "", module: "general" })}
        >
          <Plus size={16} /> New note
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="empty">
          <span className="big-emoji">📝</span>
          Start jotting down what you learn — STLC phases, locator tricks, interview tips. Click
          &quot;New note&quot; above.
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((n) => (
            <div key={n.id} className="note-card" onClick={() => setEditor(n)}>
              <h4>{n.title}</h4>
              <div className="body">{n.body}</div>
              <div className="meta">
                <span className="mod-tag">{n.module ?? "general"}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {new Date(n.updatedAt).toLocaleDateString()}
                  <button
                    className="icon-btn"
                    style={{ width: 28, height: 28 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(n.id);
                    }}
                    aria-label="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
