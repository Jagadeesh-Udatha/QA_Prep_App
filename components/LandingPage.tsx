// components/LandingPage.tsx
"use client";

import React from "react";
import { BookOpen, Zap, Code2, ArrowRight, Sparkles } from "lucide-react";

interface LandingPageProps {
  onEnter: () => void;
  onPickModule: (m: "manual" | "api" | "automation") => void;
}

/**
 * Animated landing page.
 * Theme:
 *   🐕  Bark   → friendly dog mascot (your QA mentor)
 *   🌉  Bridge → Venice canals & arched bridge SVG (the journey)
 *   🎬  Binge  → K-drama callouts in hangul + neon glow (study like a binge-watch)
 *
 * All animation is pure CSS — defined in this file's <style> tag so the
 * component is self-contained and doesn't touch globals.css.
 */
export default function LandingPage({ onEnter, onPickModule }: LandingPageProps) {
  return (
    <div className="landing">
      {/* ---------- Animated sky / canvas ---------- */}
      <div className="lp-sky" aria-hidden>
        <div className="lp-sun" />
        <div className="lp-clouds">
          <span className="lp-cloud c1">☁</span>
          <span className="lp-cloud c2">☁</span>
          <span className="lp-cloud c3">☁</span>
        </div>

        {/* Floating hangul (K-drama vibe) */}
        <div className="lp-hangul">
          <span style={{ left: "8%", animationDelay: "0s" }}>사랑</span>
          <span style={{ left: "22%", animationDelay: "2.5s" }}>드라마</span>
          <span style={{ left: "70%", animationDelay: "1.2s" }}>운명</span>
          <span style={{ left: "86%", animationDelay: "3.8s" }}>친구</span>
          <span style={{ left: "55%", animationDelay: "5s" }}>안녕</span>
        </div>

        {/* Venice silhouette */}
        <svg className="lp-venice" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden>
          {/* Water reflection band */}
          <rect x="0" y="180" width="1200" height="80" fill="url(#water)" />
          <defs>
            <linearGradient id="water" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#6fb4ad" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1e6f6a" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="bldg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e8c98a" />
              <stop offset="1" stopColor="#b97a4a" />
            </linearGradient>
          </defs>

          {/* Buildings */}
          <g fill="url(#bldg)">
            <rect x="40"  y="70"  width="80"  height="120" />
            <rect x="140" y="50"  width="60"  height="140" />
            <rect x="220" y="90"  width="100" height="100" />
            <rect x="350" y="40"  width="70"  height="150" />
            <rect x="430" y="75"  width="90"  height="115" />
            <rect x="560" y="55"  width="60"  height="135" />
            <rect x="640" y="85"  width="110" height="105" />
            <rect x="780" y="45"  width="80"  height="145" />
            <rect x="880" y="80"  width="70"  height="110" />
            <rect x="970" y="60"  width="90"  height="130" />
            <rect x="1080" y="80" width="80"  height="110" />
          </g>

          {/* Pointy domes (Venetian flair) */}
          <g fill="#b73a3a" opacity="0.85">
            <polygon points="170,50 200,10 230,50" />
            <polygon points="380,40 415,0  450,40" />
            <polygon points="800,45 830,5  860,45" />
            <polygon points="1000,60 1035,20 1070,60" />
          </g>

          {/* Arched bridge */}
          <path
            d="M250 190 Q400 90 550 190"
            stroke="#8a5a32"
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M250 190 Q400 110 550 190"
            stroke="#c89c3a"
            strokeWidth="4"
            fill="none"
          />

          {/* Tiny gondola */}
          <g className="lp-gondola">
            <ellipse cx="0" cy="0" rx="42" ry="7" fill="#1a1612" />
            <rect x="-6" y="-18" width="3" height="18" fill="#1a1612" />
          </g>
        </svg>
      </div>

      {/* ---------- Hero copy ---------- */}
      <div className="lp-hero">
        <div className="lp-eyebrow">
          <Sparkles size={14} /> Interview prep · for you
        </div>
        <h1 className="lp-title">
          <span className="lp-word w-bark">Bark</span>
          <span className="lp-dot">·</span>
          <span className="lp-word w-bridge">Bridge</span>
          <span className="lp-dot">·</span>
          <span className="lp-word w-binge">Binge</span>
        </h1>
        <p className="lp-sub">
          A loyal pup, a bridge from <em>"I don't know"</em> to <em>"I got the offer"</em>,
          and a study habit as addictive as your favourite K-drama.
        </p>

        <div className="lp-cta-row">
          <button className="lp-cta" onClick={onEnter}>
            Start prepping <ArrowRight size={18} />
          </button>
          <span className="lp-hint">No login needed · 100% free</span>
        </div>

        {/* Walking dog */}
        <div className="lp-dog" aria-hidden>
          <div className="lp-dog-body">🐕</div>
          <div className="lp-dog-shadow" />
        </div>
      </div>

      {/* ---------- Module cards ---------- */}
      <div className="lp-modules">
        <button className="lp-mod manual" onClick={() => onPickModule("manual")}>
          <div className="lp-mod-icon"><BookOpen size={22} /></div>
          <div className="lp-mod-title">Manual Testing</div>
          <div className="lp-mod-desc">Where every QA journey begins — fundamentals, STLC, bug life cycle.</div>
          <div className="lp-mod-meta">90+ cards · 10 quiz</div>
        </button>

        <button className="lp-mod api" onClick={() => onPickModule("api")}>
          <div className="lp-mod-icon"><Zap size={22} /></div>
          <div className="lp-mod-title">API Testing</div>
          <div className="lp-mod-desc">Postman, REST Assured, status codes, auth, contract testing.</div>
          <div className="lp-mod-meta">60+ cards · 10 quiz</div>
        </button>

        <button className="lp-mod automation" onClick={() => onPickModule("automation")}>
          <div className="lp-mod-icon"><Code2 size={22} /></div>
          <div className="lp-mod-title">Automation</div>
          <div className="lp-mod-desc">Selenium + Java, TestNG, POM. Every code block runs out of the box.</div>
          <div className="lp-mod-meta">36+ cards · 10 quiz</div>
        </button>
      </div>

      <div className="lp-footer">
        Made with <span style={{ color: "#b73a3a" }}>♥</span>
      </div>

      {/* ---------- Scoped styles ---------- */}
      <style jsx>{`
        .landing {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(180deg, #ffe9c4 0%, #f5d089 40%, #f0bd6a 70%, #1e6f6a 100%);
          overflow: hidden;
          font-family: "Newsreader", Georgia, serif;
          color: #2a2418;
          padding: 24px 24px 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        :global(.dark) .landing {
          background: linear-gradient(180deg, #1a1d2e 0%, #2a2638 40%, #3a2840 70%, #0f4f4a 100%);
          color: #f0e7d4;
        }

        /* ---- Sky ---- */
        .lp-sky {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .lp-sun {
          position: absolute;
          top: 60px; right: 10%;
          width: 120px; height: 120px;
          border-radius: 50%;
          background: radial-gradient(circle, #ffd76a 0%, #ff9a3c 60%, transparent 70%);
          box-shadow: 0 0 80px 20px rgba(255, 196, 90, 0.5);
          animation: lpSunPulse 6s ease-in-out infinite;
        }
        :global(.dark) .lp-sun {
          background: radial-gradient(circle, #d8d2f0 0%, #8a7fd0 60%, transparent 70%);
          box-shadow: 0 0 80px 20px rgba(150, 130, 220, 0.4);
        }
        @keyframes lpSunPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }

        .lp-clouds { position: absolute; inset: 0; }
        .lp-cloud {
          position: absolute;
          font-size: 48px;
          opacity: 0.7;
          animation: lpDrift linear infinite;
        }
        .lp-cloud.c1 { top: 80px;  left: -10%; animation-duration: 55s; }
        .lp-cloud.c2 { top: 140px; left: -25%; animation-duration: 75s; font-size: 64px; }
        .lp-cloud.c3 { top: 50px;  left: -40%; animation-duration: 90s; font-size: 36px; }
        @keyframes lpDrift {
          to { transform: translateX(140vw); }
        }

        /* Floating hangul characters */
        .lp-hangul span {
          position: absolute;
          top: 100%;
          font-family: "Noto Sans KR", "Apple SD Gothic Neo", sans-serif;
          font-size: 22px;
          color: rgba(183, 58, 58, 0.45);
          font-weight: 700;
          animation: lpRise 10s linear infinite;
          text-shadow: 0 0 12px rgba(255, 100, 100, 0.4);
        }
        :global(.dark) .lp-hangul span {
          color: rgba(255, 180, 180, 0.5);
          text-shadow: 0 0 14px rgba(255, 100, 100, 0.5);
        }
        @keyframes lpRise {
          0%   { transform: translateY(0) rotate(0); opacity: 0; }
          15%  { opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translateY(-110vh) rotate(8deg); opacity: 0; }
        }

        /* Venice silhouette */
        .lp-venice {
          position: absolute;
          left: 0; right: 0; bottom: 0;
          width: 100%;
          height: 260px;
          opacity: 0.95;
        }
        .lp-gondola {
          transform: translate(280px, 200px);
          animation: lpGondola 14s ease-in-out infinite alternate;
        }
        @keyframes lpGondola {
          0%   { transform: translate(180px, 202px); }
          100% { transform: translate(620px, 200px); }
        }

        /* ---- Hero ---- */
        .lp-hero {
          position: relative;
          z-index: 2;
          max-width: 880px;
          width: 100%;
          padding: 80px 16px 40px;
          text-align: center;
        }
        .lp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #5b4e35;
          margin-bottom: 18px;
        }
        :global(.dark) .lp-eyebrow {
          background: rgba(255, 255, 255, 0.08);
          color: #e5be63;
          border-color: rgba(255, 255, 255, 0.1);
        }
        .lp-title {
          margin: 0 0 18px;
          font-family: "Playfair Display", "Newsreader", Georgia, serif;
          font-size: clamp(46px, 9vw, 96px);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.02em;
          display: flex;
          flex-wrap: wrap;
          gap: 0.2em;
          justify-content: center;
        }
        .lp-word {
          display: inline-block;
          animation: lpDrop 0.9s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
        }
        .w-bark   { color: #8a5a32; animation-delay: 0.05s; }
        .w-bridge { color: #1e6f6a; animation-delay: 0.25s; }
        .w-binge  { color: #b73a3a; animation-delay: 0.45s; }
        :global(.dark) .w-bark   { color: #e5be63; }
        :global(.dark) .w-bridge { color: #7fd2cb; }
        :global(.dark) .w-binge  { color: #ff8aa6; }
        @keyframes lpDrop {
          0%   { transform: translateY(-40px) rotate(-6deg); opacity: 0; }
          60%  { transform: translateY(6px)   rotate(2deg);  opacity: 1; }
          100% { transform: translateY(0)     rotate(0);     opacity: 1; }
        }
        .lp-dot {
          color: rgba(0, 0, 0, 0.25);
          animation: lpDrop 0.9s 0.15s both;
        }
        :global(.dark) .lp-dot { color: rgba(255, 255, 255, 0.25); }

        .lp-sub {
          margin: 0 auto 28px;
          max-width: 620px;
          font-size: 18px;
          line-height: 1.55;
          color: #4a4030;
          animation: lpFade 0.8s 0.6s both;
        }
        :global(.dark) .lp-sub { color: #cbbf9f; }
        @keyframes lpFade {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .lp-cta-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
          animation: lpFade 0.8s 0.8s both;
        }
        .lp-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 26px;
          background: #2a2418;
          color: #fbf6ea;
          border: none;
          border-radius: 999px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.4);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .lp-cta:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 12px 28px -6px rgba(0, 0, 0, 0.5);
        }
        :global(.dark) .lp-cta {
          background: #e5be63;
          color: #1a1612;
        }
        .lp-hint { font-size: 13px; color: #5b4e35; opacity: 0.85; }
        :global(.dark) .lp-hint { color: #cbbf9f; }

        /* Walking dog mascot */
        .lp-dog {
          position: relative;
          margin: 36px auto 0;
          width: 80px;
          height: 80px;
          animation: lpDogWalk 4s ease-in-out infinite;
        }
        .lp-dog-body {
          font-size: 64px;
          line-height: 1;
          animation: lpDogBob 0.6s ease-in-out infinite alternate;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.25));
        }
        .lp-dog-shadow {
          position: absolute;
          left: 12px; right: 12px;
          bottom: -6px;
          height: 8px;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 50%;
          filter: blur(3px);
          animation: lpShadow 0.6s ease-in-out infinite alternate;
        }
        @keyframes lpDogWalk {
          0%, 100% { transform: translateX(-40px); }
          50%      { transform: translateX(40px); }
        }
        @keyframes lpDogBob {
          to { transform: translateY(-4px); }
        }
        @keyframes lpShadow {
          to { transform: scaleX(0.85); opacity: 0.6; }
        }

        /* ---- Module cards ---- */
        .lp-modules {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 18px;
          max-width: 980px;
          width: 100%;
          margin: 24px auto 0;
          padding: 0 8px;
        }
        .lp-mod {
          text-align: left;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 18px;
          padding: 22px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          animation: lpFade 0.8s both;
          font-family: inherit;
          color: inherit;
        }
        .lp-mod:nth-child(1) { animation-delay: 0.9s; }
        .lp-mod:nth-child(2) { animation-delay: 1.0s; }
        .lp-mod:nth-child(3) { animation-delay: 1.1s; }
        .lp-mod:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.3);
        }
        :global(.dark) .lp-mod {
          background: rgba(34, 29, 22, 0.85);
          border-color: rgba(255, 255, 255, 0.08);
        }
        .lp-mod-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px; height: 40px;
          border-radius: 12px;
          margin-bottom: 10px;
        }
        .lp-mod.manual     .lp-mod-icon { background: #d9eceb; color: #0f4f4a; }
        .lp-mod.api        .lp-mod-icon { background: #f7e9c6; color: #8a6320; }
        .lp-mod.automation .lp-mod-icon { background: #f5dcdc; color: #8a2828; }
        :global(.dark) .lp-mod.manual     .lp-mod-icon { background: #1d3a38; color: #7fd2cb; }
        :global(.dark) .lp-mod.api        .lp-mod-icon { background: #3a2f15; color: #e5be63; }
        :global(.dark) .lp-mod.automation .lp-mod-icon { background: #3a1f1f; color: #e87a7a; }

        .lp-mod-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 6px;
        }
        .lp-mod-desc {
          font-size: 14px;
          line-height: 1.5;
          color: #5b4e35;
          margin-bottom: 10px;
        }
        :global(.dark) .lp-mod-desc { color: #cbbf9f; }
        .lp-mod-meta {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #8a7a5a;
        }
        :global(.dark) .lp-mod-meta { color: #93876a; }

        .lp-footer {
          position: relative;
          z-index: 2;
          margin-top: 40px;
          font-size: 13px;
          color: rgba(42, 36, 24, 0.7);
          text-align: center;
        }
        :global(.dark) .lp-footer { color: rgba(240, 231, 212, 0.65); }

        @media (max-width: 640px) {
          .lp-hero { padding-top: 50px; }
          .lp-venice { height: 180px; }
          .lp-sun { width: 80px; height: 80px; top: 30px; right: 6%; }
        }
      `}</style>
    </div>
  );
}
