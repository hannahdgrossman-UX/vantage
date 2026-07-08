import React from "react";
import { SourceChip } from "../chips/SourceChip.jsx";

export function TestimonialCard({ quote, initials, name, role, color }) {
  return (
    <figure style={{
      margin: 0, background: "var(--paper-raised)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-quote)", padding: "30px 28px",
      display: "flex", flexDirection: "column", gap: 20, fontFamily: "var(--font-body)",
    }}>
      <blockquote style={{
        margin: 0, fontFamily: "var(--font-display)", fontSize: 19, lineHeight: 1.45,
        fontStyle: "italic", color: "#3d3729",
      }}>“{quote}”</blockquote>
      <figcaption style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{
          width: 36, height: 36, borderRadius: "var(--radius-pill)", background: color || "var(--chip-email)",
          color: "var(--chip-fg)", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700,
        }}>{initials}</span>
        <span style={{ fontSize: 13, color: "var(--ink-soft)" }}>
          <strong style={{ color: "var(--ink)" }}>{name}</strong> · {role}
        </span>
      </figcaption>
    </figure>
  );
}
