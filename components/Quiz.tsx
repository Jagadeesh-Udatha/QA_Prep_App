// components/Quiz.tsx
"use client";
import React from "react";
import { Check, X, ChevronRight, RefreshCw, BookOpen, Trophy } from "lucide-react";

export type QuizQ = { q: string; o: string[]; a: number; e: string };
export type QuizAnswer = { choice: number; correct: boolean };

export function QuizView({
  quizCards,
  quizIdx,
  quizChoice,
  quizAnswers,
  onPick,
  onNext
}: {
  quizCards: QuizQ[];
  quizIdx: number;
  quizChoice: number | null;
  quizAnswers: QuizAnswer[];
  onPick: (i: number) => void;
  onNext: () => void;
}) {
  const q = quizCards[quizIdx];
  if (!q) return <div className="empty">No quiz questions for this module yet.</div>;

  const right = quizAnswers.filter((a) => a.correct).length;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
          fontSize: 14,
          color: "var(--muted)"
        }}
      >
        <span style={{ fontFamily: "JetBrains Mono,monospace" }}>
          Question {quizIdx + 1} of {quizCards.length}
        </span>
        <span>
          Score so far: <strong style={{ color: "var(--ink)" }}>{right}/{quizAnswers.length}</strong>
        </span>
      </div>
      <div className="progress">
        <div style={{ width: `${(quizIdx / quizCards.length) * 100}%` }} />
      </div>

      <div className="quiz-card">
        <div className="qnum">Quiz · {String(quizIdx + 1).padStart(2, "0")}</div>
        <div className="quiz-q">{q.q}</div>
        {q.o.map((opt, i) => {
          const isPicked = quizChoice === i;
          const isCorrect = q.a === i;
          let cls = "quiz-opt";
          if (quizChoice !== null) {
            if (isCorrect) cls += " correct";
            else if (isPicked) cls += " wrong";
          }
          return (
            <button
              key={i}
              className={cls}
              onClick={() => onPick(i)}
              disabled={quizChoice !== null}
            >
              <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
              <span style={{ flex: 1 }}>{opt}</span>
              {quizChoice !== null && isCorrect && <Check size={18} style={{ color: "var(--green)" }} />}
              {quizChoice !== null && isPicked && !isCorrect && <X size={18} style={{ color: "var(--crimson)" }} />}
            </button>
          );
        })}

        {quizChoice !== null && (
          <>
            <div className="quiz-explain">
              <strong>💡 Why · </strong>
              {q.e}
            </div>
            <div style={{ marginTop: 18, textAlign: "right" }}>
              <button className="nav-btn flip-btn" onClick={onNext}>
                {quizIdx === quizCards.length - 1 ? "See Results" : "Next Question"}{" "}
                <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function QuizResult({
  quizCards,
  answers,
  onRestart,
  onBackToCards
}: {
  quizCards: QuizQ[];
  answers: QuizAnswer[];
  onRestart: () => void;
  onBackToCards: () => void;
}) {
  const total = quizCards.length;
  const right = answers.filter((a) => a.correct).length;
  const wrong = total - right;
  const pct = Math.round((right / total) * 100);

  let resultClass = "fail";
  let headline = "Keep going — every wrong answer is a lesson 💪";
  let sub = "Review the cards and try again. You've got this.";
  let trophy = "🐕";

  if (pct >= 80) {
    resultClass = "ok";
    headline = "Excellent! Interview-ready 🎉";
    sub = "You're sharp. Time to polish edge cases and move to the next module.";
    trophy = "🏆";
  } else if (pct >= 60) {
    resultClass = "ok";
    headline = "Solid — almost there!";
    sub = "Strong fundamentals. Revise the cards you missed and you'll ace it.";
    trophy = "🥈";
  } else if (pct >= 40) {
    headline = "Decent start. Time for another lap.";
    sub = "Go back to the cards, re-read the answers, then retake.";
    trophy = "📚";
  }

  return (
    <div className="quiz-result">
      <div className={`result-trophy ${resultClass}`}>{trophy}</div>
      <h2 className="result-headline">{headline}</h2>
      <p className="result-sub">{sub}</p>

      <div className="result-grid">
        <div className="result-stat">
          <div className="v" style={{ color: "var(--green)" }}>{right}</div>
          <div className="l">Correct</div>
        </div>
        <div className="result-stat">
          <div className="v" style={{ color: "var(--crimson)" }}>{wrong}</div>
          <div className="l">Incorrect</div>
        </div>
        <div className="result-stat">
          <div className="v">{pct}%</div>
          <div className="l">Score</div>
        </div>
      </div>

      <div className="result-actions">
        <button className="nav-btn flip-btn" onClick={onRestart}>
          <RefreshCw size={15} /> Retake Quiz
        </button>
        <button className="nav-btn" onClick={onBackToCards}>
          <BookOpen size={15} /> Back to Cards
        </button>
      </div>

      <div className="result-review">
        <h4>📝 Review your answers</h4>
        {quizCards.map((q, i) => {
          const a = answers[i];
          if (!a) return null;
          return (
            <div key={i} className={`review-item ${a.correct ? "right" : "wrong"}`}>
              <span style={{ fontSize: 20, lineHeight: 1 }}>
                {a.correct ? "✅" : "❌"}
              </span>
              <div className="review-q">
                <div style={{ fontWeight: 600, marginBottom: 4 }}>
                  {i + 1}. {q.q}
                </div>
                {!a.correct ? (
                  <>
                    <div className="your">Your answer: {q.o[a.choice]}</div>
                    <div className="right-ans">Correct: {q.o[q.a]}</div>
                  </>
                ) : (
                  <div className="right-ans">{q.o[q.a]}</div>
                )}
                <div style={{ color: "var(--ink-soft)", fontSize: 13, marginTop: 6 }}>
                  💡 {q.e}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
