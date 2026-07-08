import React from "react";

const MARK_PATHS = [
  "M4,40 L4.7,23 Q4.9,20.5 6.6,20.2 L9.5,20 Q10.6,20.2 10.7,22 L11.2,40 Z",
  "M13.2,40 L13.6,17 Q13.8,14.4 15.5,14.2 L18.4,14.6 Q19.6,14.8 19.7,16.8 L20.2,40 Z",
  "M22.2,40 L22.7,7.5 Q22.9,4.4 24.7,4.2 L27.3,4.6 Q28.6,4.8 28.7,7.4 L29.2,40 Z",
  "M31.2,40 L31.6,20 Q31.8,17.4 33.4,17.2 L36.3,17.6 Q37.5,17.8 37.6,19.8 L38.2,40 Z",
];

export function Logo({ size = "md", onDark = false, markOnly = false }) {
  const dims = { sm: { mark: 22, word: 20 }, md: { mark: 30, word: 26 } }[size] || { mark: 30, word: 26 };
  const pillar = onDark ? "var(--on-dark)" : "var(--umber)";
  const accent = onDark ? "var(--terracotta-soft)" : "var(--terracotta)";
  const mark = (
    <svg width={dims.mark} height={dims.mark} viewBox="0 0 44 44" aria-hidden="true" style={{ paddingBottom: 4 }}>
      {MARK_PATHS.map((d, i) => (
        <path key={i} d={d} fill={i === 2 ? accent : pillar} />
      ))}
    </svg>
  );
  if (markOnly) return mark;
  return (
    <span style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
      {mark}
      <span style={{
        fontFamily: "var(--font-display)", fontSize: dims.word, fontWeight: 500,
        letterSpacing: "-0.01em", color: onDark ? "var(--on-dark)" : "var(--ink)", lineHeight: 1.15,
      }}>Vantage</span>
    </span>
  );
}
