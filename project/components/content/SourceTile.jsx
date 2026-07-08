import React, { useState } from "react";
import { SourceChip } from "../chips/SourceChip.jsx";

export function SourceTile({ color, letter, name, kind }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--paper)", border: "1px solid var(--border)", borderRadius: "var(--radius-tile)",
        padding: "22px 18px", display: "flex", flexDirection: "column", gap: 12,
        transition: "transform 0.25s, box-shadow 0.25s",
        transform: hover ? "translateY(-4px)" : "none",
        boxShadow: hover ? "var(--shadow-hover)" : "none",
        fontFamily: "var(--font-body)",
      }}
    >
      <SourceChip color={color} letter={letter} size="lg" />
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{name}</div>
        <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 3 }}>{kind}</div>
      </div>
    </div>
  );
}
