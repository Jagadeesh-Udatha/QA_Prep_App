// components/ImageRef.tsx
"use client";
import React from "react";

/**
 * A visual reference panel for real-world examples.
 * Uses themed gradient placeholders with icons + captions instead of stock images
 * (keeps the app dependency-free and bandwidth-light).
 */

const PLACEHOLDERS: Record<string, { emoji: string; gradient: string }> = {
  "swiggy-login": { emoji: "📱", gradient: "linear-gradient(135deg, #fc8019, #f4f4f4)" },
  "postman-ui": { emoji: "📮", gradient: "linear-gradient(135deg, #ff6c37, #ffd6c6)" },
  "selenium-architecture": { emoji: "🌐", gradient: "linear-gradient(135deg, #43b02a, #ace0a0)" },
  "testing-pyramid": { emoji: "🔺", gradient: "linear-gradient(135deg, #c89c3a, #f7e9c6)" },
  default: { emoji: "🐶", gradient: "linear-gradient(135deg, #1e6f6a, #d9eceb)" }
};

export default function ImageRef({
  src,
  alt,
  caption
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const placeholder = PLACEHOLDERS[src] ?? PLACEHOLDERS.default;
  return (
    <div className="img-ref">
      <div
        className="placeholder"
        style={{ background: placeholder.gradient }}
        aria-label={alt}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>{placeholder.emoji}</div>
          <div style={{ fontWeight: 600, fontSize: 15, color: "#2a2418" }}>{alt}</div>
        </div>
      </div>
      <div className="caption">📷 {caption}</div>
    </div>
  );
}
