// components/ChatWidget.tsx
"use client";
import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS_BY_SECTION: Record<string, string[]> = {
  manual: [
    "Explain bug life cycle simply",
    "Severity vs Priority with an example",
    "How do I write a great bug report?",
    "What's the difference between SDLC and STLC?",
    "How would you test the Swiggy login screen?"
  ],
  api: [
    "401 vs 403 with a real example",
    "What HTTP status codes should I memorize?",
    "Postman: chain two requests using a token",
    "REST vs SOAP in plain English",
    "How do I test a Razorpay webhook?"
  ],
  automation: [
    "Give me Selenium POM sample code",
    "Implicit vs Explicit vs Fluent wait",
    "How does StaleElementReferenceException happen?",
    "Write a TestNG DataProvider example",
    "How do I run tests on BrowserStack?"
  ],
  notes: [
    "What should I note from today's session?",
    "Give me a 7-day QA revision plan",
    "How to prepare for an HR round as a fresher QA?",
    "Top 10 most-asked QA interview questions"
  ]
};

export default function ChatWidget({ section = "manual" }: { section?: string }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const suggestions = SUGGESTIONS_BY_SECTION[section] ?? SUGGESTIONS_BY_SECTION.manual;

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, streaming]);

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || streaming) return;
    setInput("");
    const newMsgs: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(newMsgs);
    setStreaming(true);

    // Add an empty assistant message to stream into
    setMsgs((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMsgs })
      });

      if (!res.ok || !res.body) {
        const text = await res.text().catch(() => "");
        setMsgs((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: `Sorry — I couldn't reach Pup right now. ${text ? `(${text.slice(0, 120)})` : ""}`
          };
          return updated;
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMsgs((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: acc };
          return updated;
        });
      }
    } catch (e: any) {
      setMsgs((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Sorry — network error. Try again in a moment."
        };
        return updated;
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          className="chat-fab"
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          title="Ask Pup — your QA mentor"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <div className="title">
              <span style={{ fontSize: 22 }}>🐕</span> Ask Pup
              <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 400, marginLeft: 8 }}>
                · powered by Claude
              </span>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={16} />
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {msgs.length === 0 ? (
              <div className="chat-empty">
                <span className="big">🐶</span>
                <div>Hi! I'm Pup, your QA mentor.</div>
                <div style={{ fontSize: 13, marginTop: 4 }}>
                  Ask me anything about manual / API / automation testing.
                </div>
                <div className="chat-suggestions">
                  {suggestions.map((s, i) => (
                    <button key={i} className="chat-suggestion" onClick={() => send(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              msgs.map((m, i) => (
                <div key={i} className={`chat-msg ${m.role}`}>
                  {m.content || (streaming && i === msgs.length - 1 ? "…" : "")}
                </div>
              ))
            )}
            {streaming && (
              <div className="chat-typing">Pup is thinking…</div>
            )}
          </div>

          <div className="chat-input-row">
            <input
              className="chat-input"
              placeholder="Ask a QA question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              disabled={streaming}
            />
            <button
              className="chat-send"
              onClick={() => send()}
              disabled={streaming || !input.trim()}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
