// lib/notes.ts
import { kv } from "@vercel/kv";

export type Note = {
  id: string;
  title: string;
  body: string;
  module?: "manual" | "api" | "automation" | "general";
  createdAt: number;
  updatedAt: number;
};

const key = (userId: string) => `notes:${userId}`;

export async function listNotes(userId: string): Promise<Note[]> {
  const notes = (await kv.get<Note[]>(key(userId))) ?? [];
  return notes.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveNote(
  userId: string,
  partial: { id?: string; title: string; body: string; module?: Note["module"] }
): Promise<Note> {
  const notes = (await kv.get<Note[]>(key(userId))) ?? [];
  const now = Date.now();
  if (partial.id) {
    const i = notes.findIndex((n) => n.id === partial.id);
    if (i === -1) throw new Error("Note not found");
    notes[i] = {
      ...notes[i],
      title: partial.title,
      body: partial.body,
      module: partial.module ?? notes[i].module,
      updatedAt: now
    };
    await kv.set(key(userId), notes);
    return notes[i];
  } else {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: partial.title,
      body: partial.body,
      module: partial.module ?? "general",
      createdAt: now,
      updatedAt: now
    };
    notes.unshift(newNote);
    await kv.set(key(userId), notes);
    return newNote;
  }
}

export async function deleteNote(userId: string, id: string): Promise<void> {
  const notes = (await kv.get<Note[]>(key(userId))) ?? [];
  const filtered = notes.filter((n) => n.id !== id);
  await kv.set(key(userId), filtered);
}
