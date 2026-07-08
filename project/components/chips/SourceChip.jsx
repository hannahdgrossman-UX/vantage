import React from "react";

export function SourceChip({ color = "var(--chip-news)", letter = "Nw", size = "md" }) {
  const px = { sm: 26, md: 30, lg: 34 }[size] || 30;
  const radius = { sm: 8, md: 9, lg: 10 }[size] || 9;
  const fontSize = { sm: 12, md: 12, lg: 14 }[size] || 12;
  return (
    <span style={{
      width: px, height: px, flex: "none", borderRadius: radius, background: color,
      color: "var(--chip-fg)", display: "grid", placeItems: "center",
      fontSize, fontWeight: 700, fontFamily: "var(--font-body)",
    }}>{letter}</span>
  );
}
