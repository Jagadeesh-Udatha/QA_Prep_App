// components/JargonText.tsx
"use client";
import React, { useState } from "react";
import { GLOSSARY } from "@/data/glossary";

/**
 * Render text with two kinds of inline markup:
 *  1) [Display Text](glossary:Term)   -> hoverable jargon tooltip
 *  2) **bold text**                   -> <strong>
 *  3) `code text`                     -> <code>
 *
 * Used inside answer fields where we want to teach jargon contextually.
 */
export default function JargonText({ text }: { text: string }) {
  // Tokenize: glossary, bold, inline code, plain
  // We do a single pass with a regex.
  const tokens = tokenize(text);
  return (
    <>
      {tokens.map((t, i) => {
        if (t.type === "glossary") {
          return <JargonChip key={i} display={t.display} term={t.term} />;
        }
        if (t.type === "bold") return <strong key={i}>{t.text}</strong>;
        if (t.type === "code") return <code key={i} className="markdown-code">{t.text}</code>;
        // plain
        return <span key={i}>{t.text}</span>;
      })}
    </>
  );
}

type Token =
  | { type: "plain"; text: string }
  | { type: "bold"; text: string }
  | { type: "code"; text: string }
  | { type: "glossary"; display: string; term: string };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  // Combined regex for [text](glossary:term), **bold**, and `code`
  const re = /\[([^\]]+)\]\(glossary:([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let lastIdx = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input)) !== null) {
    if (m.index > lastIdx) {
      tokens.push({ type: "plain", text: input.slice(lastIdx, m.index) });
    }
    if (m[1] && m[2]) {
      tokens.push({ type: "glossary", display: m[1], term: m[2] });
    } else if (m[3]) {
      tokens.push({ type: "bold", text: m[3] });
    } else if (m[4]) {
      tokens.push({ type: "code", text: m[4] });
    }
    lastIdx = re.lastIndex;
  }
  if (lastIdx < input.length) {
    tokens.push({ type: "plain", text: input.slice(lastIdx) });
  }
  return tokens;
}

function JargonChip({ display, term }: { display: string; term: string }) {
  const [open, setOpen] = useState(false);
  const definition = GLOSSARY[term] ?? "Definition not found.";
  return (
    <span
      className="jargon"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
    >
      {display}
      {open && <span className="jargon-tip">{definition}</span>}
    </span>
  );
}
