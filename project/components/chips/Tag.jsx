import React from "react";

export function Tag({ children }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
      color: "var(--terracotta)", background: "var(--terracotta-tint)",
      padding: "4px 8px", borderRadius: "var(--radius-pill)", flex: "none",
      fontFamily: "var(--font-body)",
    }}>{children}</span>
  );
}
