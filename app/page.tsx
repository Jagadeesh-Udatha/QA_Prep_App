// app/page.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Code2,
  Zap,
  StickyNote,
  Sun,
  Moon,
  Menu,
  LogIn,
  LogOut,
  Home,
  ListChecks
} from "lucide-react";
import FlashCard, { CardData } from "@/components/FlashCard";
import { QuizView, QuizResult, QuizAnswer } from "@/components/Quiz";
import NotesView from "@/components/NotesView";
import AuthModal from "@/components/AuthModal";
import ChatWidget from "@/components/ChatWidget";
import LandingPage from "@/components/LandingPage";
import { MANUAL, MANUAL_PREREQS } from "@/data/manual";
import { API, API_PREREQS } from "@/data/api";
import { AUTOMATION, AUTOMATION_PREREQS } from "@/data/automation";
import { QUIZZES } from "@/data/quizzes";

const FREQ: Record<string, { label: string; cls: string }> = {
  hot: { label: "🔥 Hot", cls: "freq-hot" },
  star: { label: "⭐ Common", cls: "freq-star" },
  pin: { label: "📌 Good", cls: "freq-pin" }
};

const MODULES = {
  manual: {
    title: "Manual Testing",
    icon: BookOpen,
    color: "manual",
    data: MANUAL as CardData[],
    prereqs: MANUAL_PREREQS,
    blurb: "Where every QA journey begins — the fundamentals."
  },
  api: {
    title: "API Testing",
    icon: Zap,
    color: "api",
    data: API as CardData[],
    prereqs: API_PREREQS,
    blurb: "Behind every shiny UI, there's an API doing the work."
  },
  automation: {
    title: "Automation Testing",
    icon: Code2,
    color: "automation",
    data: AUTOMATION as CardData[],
    prereqs: AUTOMATION_PREREQS,
    blurb: "Selenium + Java. Automation that runs while you sleep."
  }
};

type ModuleKey = keyof typeof MODULES;
type Mode = "flash" | "quiz" | "flagged";
type View = "index" | "card";

export default function QAPrepApp() {
  // theme
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // navigation
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [section, setSection] = useState<ModuleKey | "notes">("manual");
  const [mode, setMode] = useState<Mode>("flash");
  const [view, setView] = useState<View>("index");
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mascot, setMascot] = useState<{ state: string; msg: string }>({ state: "idle", msg: "" });

  // quiz
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  // user
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // mobile detection (post-mount so it doesn't trip SSR)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // load user on mount
  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => {});
    // load flagged from localStorage for persistence even when logged out
    try {
      const raw = localStorage.getItem("bbb_flagged");
      if (raw) setFlagged(JSON.parse(raw));
    } catch {}
    // skip landing for returning visitors
    try {
      if (localStorage.getItem("bbb_entered") === "1") setEntered(true);
    } catch {}
    setMounted(true);
  }, []);

  // persist flagged locally
  useEffect(() => {
    try {
      localStorage.setItem("bbb_flagged", JSON.stringify(flagged));
    } catch {}
  }, [flagged]);

  // ----- helpers -----
  const isModule = section !== "notes";
  const moduleKey: ModuleKey = isModule ? (section as ModuleKey) : "manual";
  const cards = isModule ? MODULES[moduleKey].data : [];
  const quizCards = isModule ? QUIZZES[moduleKey] : [];

  const filteredCards = useMemo(() => {
    if (!isModule) return [];
    return mode === "flagged" ? cards.filter((c) => flagged[c.id]) : cards;
  }, [cards, mode, flagged, isModule]);

  // reset when section / mode changes
  useEffect(() => {
    setIdx(0);
    setFlipped(false);
    setView("index");
  }, [section, mode]);
  useEffect(() => {
    resetQuiz();
  }, [section]);

  const resetQuiz = () => {
    setQuizIdx(0);
    setQuizChoice(null);
    setQuizAnswers([]);
    setQuizFinished(false);
  };

  const toggleFlag = (id: string) =>
    setFlagged((f) => ({ ...f, [id]: !f[id] }));

  const openCard = (i: number) => {
    setIdx(i);
    setFlipped(false);
    setView("card");
    setSidebarOpen(false);
  };

  const next = () => {
    if (idx < filteredCards.length - 1) {
      setIdx(idx + 1);
      setFlipped(false);
    }
  };
  const prev = () => {
    if (idx > 0) {
      setIdx(idx - 1);
      setFlipped(false);
    }
  };

  const handleQuizPick = (i: number) => {
    if (quizChoice !== null) return;
    setQuizChoice(i);
    const right = quizCards[quizIdx].a === i;
    setQuizAnswers((prev) => [...prev, { choice: i, correct: right }]);
    setMascot({
      state: right ? "happy" : "sad",
      msg: right ? "Good boy! 🐕" : "Sniff sniff… try again!"
    });
    setTimeout(() => setMascot({ state: "idle", msg: "" }), 1800);
  };

  const nextQuiz = () => {
    if (quizIdx === quizCards.length - 1) setQuizFinished(true);
    else {
      setQuizIdx(quizIdx + 1);
      setQuizChoice(null);
    }
  };

  const logout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" })
    });
    setUser(null);
  };

  // ============ RENDER ============
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const current = filteredCards[idx];

  // Landing page (shown on first visit; remembered via localStorage)
  if (!mounted) {
    // Avoid SSR/CSR flash — render an invisible placeholder until we know
    // whether to show the landing page or the app shell.
    return <div style={{ minHeight: "100vh", background: "var(--bg)" }} />;
  }
  if (!entered) {
    const enter = (target?: ModuleKey) => {
      if (target) {
        setSection(target);
        setView("index");
        setMode("flash");
      }
      setEntered(true);
      try { localStorage.setItem("bbb_entered", "1"); } catch {}
    };
    return (
      <LandingPage
        onEnter={() => enter()}
        onPickModule={(m) => enter(m)}
      />
    );
  }

  const goHome = () => {
    setEntered(false);
    try { localStorage.removeItem("bbb_entered"); } catch {}
  };

  return (
    <div className="app-shell">
      {/* HEADER */}
      <header className="qa-header">
        <div className="qa-brand" onClick={() => setView("index")} title="Back to module index">
          <div className="logo">🐕</div>
          <div>
            <h1>Bark, Bridge &amp; Binge</h1>
            <p>QA Interview Prep · for the curious tester</p>
          </div>
        </div>
        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={goHome}
            aria-label="Home"
            title="Show landing page"
          >
            🏠
          </button>
          {user ? (
            <>
              <span className="user-pill" title={user.email}>
                <span style={{ fontSize: 14 }}>🐶</span>
                <span>{user.email.split("@")[0]}</span>
              </span>
              <button className="icon-btn" onClick={logout} aria-label="Log out" title="Log out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button
              className="icon-btn"
              onClick={() => setAuthOpen(true)}
              aria-label="Log in"
              title="Log in"
            >
              <LogIn size={16} />
            </button>
          )}
          <button
            className="icon-btn"
            onClick={() => setSidebarOpen((o) => !o)}
            aria-label="Menu"
            style={{ display: isMobile ? "flex" : "none" }}
          >
            <Menu size={16} />
          </button>
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </header>

      <div className="qa-layout">
        {/* SIDEBAR */}
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="sb-section">
            <div className="sb-label">Modules</div>
            {(Object.entries(MODULES) as [ModuleKey, typeof MODULES[ModuleKey]][]).map(([k, m]) => {
              const Icon = m.icon;
              return (
                <button
                  key={k}
                  className={`mod-btn ${section === k ? `active ${m.color}` : ""}`}
                  onClick={() => {
                    setSection(k);
                    setSidebarOpen(false);
                  }}
                >
                  <Icon size={18} /> {m.title}
                </button>
              );
            })}
            <button
              className={`mod-btn ${section === "notes" ? "active notes" : ""}`}
              onClick={() => {
                setSection("notes");
                setSidebarOpen(false);
              }}
            >
              <StickyNote size={18} /> My Notes
            </button>
          </div>

          {isModule && (
            <>
              <div className="sb-section">
                <div className="sb-label">Study Mode</div>
                <div className="mode-tabs">
                  <button
                    className={`mode-tab ${mode === "flash" ? "active" : ""}`}
                    onClick={() => setMode("flash")}
                  >
                    Cards
                  </button>
                  <button
                    className={`mode-tab ${mode === "quiz" ? "active" : ""}`}
                    onClick={() => {
                      setMode("quiz");
                      resetQuiz();
                    }}
                  >
                    Quiz
                  </button>
                  <button
                    className={`mode-tab ${mode === "flagged" ? "active" : ""}`}
                    onClick={() => setMode("flagged")}
                  >
                    Flagged{flaggedCount > 0 && ` (${flaggedCount})`}
                  </button>
                </div>
              </div>

              {mode !== "quiz" && view === "card" && (
                <div className="sb-section">
                  <div className="sb-label">Quick jump</div>
                  <button
                    className="mod-btn"
                    style={{ padding: "8px 12px", fontSize: 13 }}
                    onClick={() => setView("index")}
                  >
                    <Home size={14} /> All topics
                  </button>
                </div>
              )}
            </>
          )}
        </aside>

        {/* MAIN */}
        <main className="main">
          {section === "notes" ? (
            <>
              <div className="module-hero">
                <div className="tag">Personal · Your QA Journal</div>
                <h2>My Notes</h2>
                <p>Save anything you learn outside the cards — code snippets, interview tips, things to revisit.</p>
              </div>
              <NotesView user={user} onLoginClick={() => setAuthOpen(true)} />
            </>
          ) : (
            <>
              <div className="module-hero">
                <div className="tag">
                  Module · {String(Object.keys(MODULES).indexOf(moduleKey) + 1).padStart(2, "0")} of 03
                </div>
                <h2>{MODULES[moduleKey].title}</h2>
                <p>{MODULES[moduleKey].blurb}</p>
              </div>

              {mode === "quiz" ? (
                quizFinished ? (
                  <QuizResult
                    quizCards={quizCards}
                    answers={quizAnswers}
                    onRestart={resetQuiz}
                    onBackToCards={() => {
                      setMode("flash");
                      setView("index");
                    }}
                  />
                ) : (
                  <QuizView
                    quizCards={quizCards}
                    quizIdx={quizIdx}
                    quizChoice={quizChoice}
                    quizAnswers={quizAnswers}
                    onPick={handleQuizPick}
                    onNext={nextQuiz}
                  />
                )
              ) : view === "index" ? (
                <>
                  {/* ===== PREREQUISITES ===== */}
                  {mode !== "flagged" && (
                    <div className="prereq-card">
                      <h3>{MODULES[moduleKey].prereqs.title}</h3>
                      <p className="prereq-intro">{MODULES[moduleKey].prereqs.intro}</p>
                      <div className="prereq-grid">
                        {MODULES[moduleKey].prereqs.items.map((it, i) => (
                          <div key={i} className="prereq-item">
                            <h4>{it.h}</h4>
                            <p>{it.d}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ===== STATS ===== */}
                  <div className="stats-row">
                    <span className="stat-pill">
                      <strong>{cards.length}</strong> total questions
                    </span>
                    <span className="stat-pill">
                      🔥 <strong>{cards.filter((c) => c.freq === "hot").length}</strong> very-frequently asked
                    </span>
                    <span className="stat-pill">
                      ⭐ <strong>{cards.filter((c) => c.freq === "star").length}</strong> commonly asked
                    </span>
                    {flaggedCount > 0 && (
                      <span className="stat-pill">
                        🚩 <strong>{flaggedCount}</strong> flagged
                      </span>
                    )}
                  </div>

                  {/* ===== FOUNDATION SECTION ===== */}
                  {filteredCards.some((c) => c.foundation) && mode !== "flagged" && (
                    <>
                      <div className="section-divider">
                        <hr />
                        <span>Start here — Foundation</span>
                        <hr />
                      </div>
                      <div className="topic-grid">
                        {filteredCards.map(
                          (c, i) =>
                            c.foundation && (
                              <button key={c.id} className="topic-card foundation" onClick={() => openCard(i)}>
                                <div className="topic-num">FOUNDATION · 00{i + 1}</div>
                                <div className="topic-q">{c.q.replace("FOUNDATION: ", "")}</div>
                                <div className="topic-meta">
                                  <span className="freq-mini freq-hot">🔥 Must read</span>
                                  {flagged[c.id] && <span className="flag-dot" />}
                                </div>
                              </button>
                            )
                        )}
                      </div>
                    </>
                  )}

                  {/* ===== ALL OTHER QUESTIONS ===== */}
                  <div className="section-divider">
                    <hr />
                    <span>
                      {mode === "flagged" ? "Your flagged cards" : "All interview questions"}
                    </span>
                    <hr />
                  </div>

                  {filteredCards.length === 0 ? (
                    <div className="empty">
                      <span className="big-emoji">🐶</span>
                      {mode === "flagged"
                        ? "No flagged cards yet. Open a card and click 'Flag for Review'."
                        : "No cards yet."}
                    </div>
                  ) : (
                    <div className="topic-grid">
                      {filteredCards.map(
                        (c, i) =>
                          !c.foundation && (
                            <button key={c.id} className="topic-card" onClick={() => openCard(i)}>
                              <div className="topic-num">Q · {String(i + 1).padStart(2, "0")}</div>
                              <div className="topic-q">{c.q}</div>
                              <div className="topic-meta">
                                <span className={`freq-mini ${FREQ[c.freq].cls}`}>
                                  {FREQ[c.freq].label}
                                </span>
                                {flagged[c.id] && <span className="flag-dot" />}
                              </div>
                            </button>
                          )
                      )}
                    </div>
                  )}
                </>
              ) : (
                // ===== CARD VIEW =====
                <>
                  <div style={{ marginBottom: 14 }}>
                    <button className="nav-btn" onClick={() => setView("index")}>
                      <Home size={15} /> Back to all topics
                    </button>
                  </div>
                  <div className="progress">
                    <div
                      style={{
                        width:
                          filteredCards.length === 0
                            ? "0%"
                            : `${((idx + 1) / filteredCards.length) * 100}%`
                      }}
                    />
                  </div>
                  {current && (
                    <FlashCard
                      card={current}
                      idx={idx}
                      total={filteredCards.length}
                      flipped={flipped}
                      setFlipped={setFlipped}
                      flagged={!!flagged[current.id]}
                      onFlag={() => toggleFlag(current.id)}
                      onPrev={prev}
                      onNext={next}
                    />
                  )}
                </>
              )}
            </>
          )}
        </main>
      </div>

      {/* MASCOT (quiz reactions) */}
      <div className={`mascot ${mascot.state}`}>
        {mascot.state === "happy" ? "🐶" : mascot.state === "sad" ? "🐕‍🦺" : "🐕"}
        {mascot.msg && <div className="mascot-bubble">{mascot.msg}</div>}
      </div>

      {/* CHAT (Claude Haiku) */}
      <ChatWidget section={section} />

      {/* AUTH MODAL */}
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthed={(u) => setUser(u)}
      />
    </div>
  );
}
