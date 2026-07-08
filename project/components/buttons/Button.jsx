import React, { useState } from "react";

const VARIANTS = {
  primary:  { background: "var(--ink)", color: "var(--on-dark)", border: "1px solid transparent", hoverBg: "var(--terracotta)", hoverFg: "#fff" },
  accent:   { background: "var(--terracotta)", color: "#fff", border: "1px solid transparent", hoverBg: "var(--ink)", hoverFg: "var(--on-dark)" },
  outline:  { background: "transparent", color: "var(--ink)", border: "1px solid var(--border-outline-btn)", hoverBg: "transparent", hoverFg: "var(--ink)", hoverOpacity: 0.85 },
};

export function Button({ variant = "primary", size = "md", children, style, ...rest }) {
  const [hover, setHover] = useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const pad = { md: "15px 28px", sm: "10px 20px" }[size] || "15px 28px";
  const fontSize = { md: 15, sm: 14 }[size] || 15;
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: pad,
        borderRadius: "var(--radius-pill)",
        border: v.border,
        background: hover ? v.hoverBg : v.background,
        color: hover ? v.hoverFg : v.color,
        opacity: hover && v.hoverOpacity ? v.hoverOpacity : 1,
        fontSize,
        fontWeight: 600,
        fontFamily: "var(--font-body)",
        cursor: "pointer",
        transition: "background 0.2s, color 0.2s, opacity 0.2s",
        ...style,
      }}
      {...rest}
    >{children}</button>
  );
}
