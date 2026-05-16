// components/FlashCard.tsx
"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Flag, RotateCcw, ChevronDown, Download } from "lucide-react";
import FlowChart from "./FlowChart";
import JargonText from "./JargonText";
import ImageRef from "./ImageRef";
import { FOLLOWUP_ANSWERS } from "@/data/followups";

const FREQ_LABEL: Record<string, { label: string; cls: string }> = {
  hot: { label: "🔥 Very Frequently Asked", cls: "freq-hot" },
  star: { label: "⭐ Commonly Asked", cls: "freq-star" },
  pin: { label: "📌 Good to Know", cls: "freq-pin" }
};

type FlowchartT = { title?: string; nodes: string[] };
type TestRow = {
  id: string;
  desc: string;
  pre: string;
  steps: string;
  expected: string;
  status: string;
  severity?: string;
  priority?: string;
};
type GenericTable = { headers: string[]; rows: string[][] };
type StructBlock = { h: string; b: string };
type StructAnswer = {
  heading?: string;
  blocks: StructBlock[];
  rules?: string[];
};

export type CardData = {
  id: string;
  q: string;
  freq: "hot" | "star" | "pin";
  foundation?: boolean;
  isJavaRefresher?: boolean;
  analogy: string;
  plain: string;
  technicalStructured?: StructAnswer;
  technical?: string;
  realworld?: string;
  flowchart?: FlowchartT;
  testTable?: TestRow[];
  table?: GenericTable;
  code?: string;
  java?: string;
  /**
   * Plain-English walkthrough of the code, aimed at absolute beginners.
   * Rendered as a yellow callout under the code block.
   */
  explain?: string;
  javaRefresher?: string;
  image?: { src: string; alt: string; caption: string };
  followups?: string[];
};

export default function FlashCard({
  card,
  idx,
  total,
  flipped,
  setFlipped,
  flagged,
  onFlag,
  onPrev,
  onNext
}: {
  card: CardData;
  idx: number;
  total: number;
  flipped: boolean;
  setFlipped: (v: boolean | ((prev: boolean) => boolean)) => void;
  flagged: boolean;
  onFlag: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [openFollowups, setOpenFollowups] = useState<Record<string, boolean>>({});

  const toggleFollowup = (q: string) =>
    setOpenFollowups((p) => ({ ...p, [q]: !p[q] }));

  const cleanQ = card.q.replace("FOUNDATION: ", "");

  return (
    <div className="flash-wrap">
      <div className={`flash ${flipped ? "flipped" : ""}`}>
        {/* ============ FRONT ============ */}
        <div className="flash-face front">
          <div className="flash-meta">
            <span className="qnum">
              Q · {String(idx + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
            </span>
            {card.foundation && <span className="foundation-badge">⭐ Foundation</span>}
            {card.isJavaRefresher && (
              <span
                className="diff-pill"
                style={{
                  background: "var(--teal-lt)",
                  color: "var(--teal-dk)",
                  borderColor: "var(--teal)"
                }}
              >
                Java Refresher
              </span>
            )}
          </div>
          <div className="qtext">{cleanQ}</div>
          <div style={{ flex: 1 }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              width: "100%",
              gap: 12,
              flexWrap: "wrap"
            }}
          >
            <span className={`freq-badge ${FREQ_LABEL[card.freq].cls}`}>
              {FREQ_LABEL[card.freq].label}
            </span>
            <span style={{ fontSize: 13, color: "var(--muted)", fontStyle: "italic" }}>
              Tap &quot;Reveal Answer&quot; to flip the card →
            </span>
          </div>
        </div>

        {/* ============ BACK ============ */}
        <div className="flash-face back">
          <div className="flash-meta">
            <span className="qnum">Answer · {String(idx + 1).padStart(2, "0")}</span>
            <span className={`freq-badge ${FREQ_LABEL[card.freq].cls}`}>
              {FREQ_LABEL[card.freq].label}
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Fraunces',serif",
              fontSize: 20,
              fontWeight: 600,
              marginBottom: 20,
              lineHeight: 1.3
            }}
          >
            {cleanQ}
          </div>

          {/* 🐶 Analogy */}
          <div className="section">
            <h4>🐶 Fun Analogy</h4>
            <p>
              <JargonText text={card.analogy} />
            </p>
          </div>

          {/* 📖 Plain English */}
          <div className="section">
            <h4>📖 Plain English</h4>
            <p>
              <JargonText text={card.plain} />
            </p>
          </div>

          {/* 🎯 Interview-Ready Answer (structured) */}
          {card.technicalStructured ? (
            <div className="section">
              <h4>🎯 Interview-Ready Answer</h4>
              <div className="structured-answer">
                {card.technicalStructured.heading && (
                  <p className="struct-heading">{card.technicalStructured.heading}</p>
                )}
                {card.technicalStructured.blocks.map((b, i) => (
                  <div className="struct-block" key={i}>
                    <p className="sb-h">
                      <JargonText text={b.h} />
                    </p>
                    <p className="sb-b">
                      <JargonText text={b.b} />
                    </p>
                  </div>
                ))}
                {card.technicalStructured.rules && card.technicalStructured.rules.length > 0 && (
                  <div className="struct-rules">
                    <p className="struct-rules-title">Quick rules to remember</p>
                    <ul>
                      {card.technicalStructured.rules.map((r, i) => (
                        <li key={i}>
                          <JargonText text={r} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ) : card.technical ? (
            <div className="section">
              <h4>🎯 Interview-Ready Answer</h4>
              <p style={{ whiteSpace: "pre-wrap" }}>
                <JargonText text={card.technical} />
              </p>
            </div>
          ) : null}

          {/* 🌍 Real World */}
          {card.realworld && (
            <div className="section">
              <h4>🌍 Real-World Example</h4>
              <p style={{ whiteSpace: "pre-wrap" }}>
                <JargonText text={card.realworld} />
              </p>
              {card.image && (
                <ImageRef src={card.image.src} alt={card.image.alt} caption={card.image.caption} />
              )}
            </div>
          )}

          {/* 🔀 Animated Flowchart */}
          {card.flowchart && flipped && (
            <FlowChart
              title={card.flowchart.title}
              nodes={card.flowchart.nodes}
              replayKey={card.id + "-" + flipped}
            />
          )}

          {/* 📋 Test Case Table */}
          {card.testTable && (
            <div className="section">
              <h4>📋 Sample Test Cases</h4>
              <div style={{ overflowX: "auto" }}>
                <table className="tt">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Description</th>
                      <th>Pre-conditions</th>
                      <th>Steps</th>
                      <th>Expected</th>
                      <th>Severity</th>
                      <th>Priority</th>
                      <th>Type / Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {card.testTable.map((r) => (
                      <tr key={r.id}>
                        <td
                          style={{
                            whiteSpace: "nowrap",
                            fontSize: 12,
                            fontFamily: "JetBrains Mono,monospace"
                          }}
                        >
                          {r.id}
                        </td>
                        <td>{r.desc}</td>
                        <td>{r.pre}</td>
                        <td>{r.steps}</td>
                        <td>{r.expected}</td>
                        <td style={{ whiteSpace: "nowrap" }}>{r.severity ?? "—"}</td>
                        <td style={{ whiteSpace: "nowrap" }}>{r.priority ?? "—"}</td>
                        <td style={{ whiteSpace: "nowrap" }}>{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Generic table */}
          {card.table && (
            <div className="section">
              <div style={{ overflowX: "auto" }}>
                <table className="tt">
                  <thead>
                    <tr>
                      {card.table.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {card.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci}>
                            <JargonText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 💻 Code */}
          {card.code && (
            <div className="section">
              <h4>💻 Code Example</h4>
              <pre className="code-box">{card.code}</pre>
              {card.id.startsWith("auto_") && (
                <a
                  className="download-btn"
                  href={`/api/download?id=${encodeURIComponent(card.id)}`}
                  download
                >
                  <Download size={14} /> Download IntelliJ project (.zip)
                </a>
              )}
            </div>
          )}

          {card.java && (
            <div className="section">
              <h4>💻 Java / Selenium Code</h4>
              <pre className="code-box">{card.java}</pre>
              {card.id.startsWith("auto_") && (
                <a
                  className="download-btn"
                  href={`/api/download?id=${encodeURIComponent(card.id)}`}
                  download
                >
                  <Download size={14} /> Download IntelliJ project (.zip)
                </a>
              )}
            </div>
          )}

          {/* � Beginner-friendly explanation of the code */}
          {card.explain && (card.code || card.java) && (
            <div className="callout explain">
              <strong>📖 Beginner walkthrough · </strong>
              <span style={{ whiteSpace: "pre-wrap" }}>
                <JargonText text={card.explain} />
              </span>
            </div>
          )}

          {/* �🔁 Java Refresher callout */}
          {card.javaRefresher && (
            <div className="callout java">
              <strong>🔁 Java Refresher · </strong>
              <JargonText text={card.javaRefresher} />
            </div>
          )}

          {/* ❓ Follow-ups */}
          {card.followups && card.followups.length > 0 && (
            <div className="followups">
              <h5>❓ Likely Follow-Up Questions (click to expand)</h5>
              {card.followups.map((f, i) => {
                const isOpen = !!openFollowups[f];
                const answer = FOLLOWUP_ANSWERS[f];
                return (
                  <div key={i} className="followup-item">
                    <div
                      className={`followup-q ${isOpen ? "open" : ""}`}
                      onClick={() => toggleFollowup(f)}
                    >
                      <ChevronDown size={16} className="chev" />
                      <span>{f}</span>
                    </div>
                    {isOpen && (
                      <div className="followup-a">
                        {answer ?? (
                          <em>Answer coming soon — try researching this one!</em>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="nav-row">
        <button className="nav-btn" onClick={onPrev} disabled={idx === 0}>
          <ChevronLeft size={16} /> Previous
        </button>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className={`nav-btn flag-btn ${flagged ? "flagged" : ""}`}
            onClick={onFlag}
          >
            <Flag size={15} /> {flagged ? "Flagged" : "Flag for Review"}
          </button>
          <button className="nav-btn flip-btn" onClick={() => setFlipped((f) => !f)}>
            <RotateCcw size={15} /> {flipped ? "See Question" : "Reveal Answer"}
          </button>
        </div>
        <button className="nav-btn" onClick={onNext} disabled={idx === total - 1}>
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
