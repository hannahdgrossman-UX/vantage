import React, { useState } from "react";

export function PricingCard({ name, price, per, features = [], cta, dark = false, ctaVariant }) {
  const [hover, setHover] = useState(false);
  const accentCta = ctaVariant === "accent" || (dark && ctaVariant !== "outline");
  return (
    <div style={{
      background: dark ? "var(--ink)" : "var(--paper)",
      color: dark ? "var(--on-dark)" : "var(--ink)",
      border: "1px solid var(--border)", borderRadius: "var(--radius-card)",
      padding: "34px 30px", display: "flex", flexDirection: "column", gap: 18,
      fontFamily: "var(--font-body)",
    }}>
      <div style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, opacity: 0.7 }}>{name}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 46 }}>{price}</span>
        <span style={{ fontSize: 14, opacity: 0.65 }}>{per}</span>
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 14.5, lineHeight: 1.5 }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: "flex", gap: 10 }}>
            <span style={{ color: "var(--terracotta-dim)" }}>—</span>{f}
          </li>
        ))}
      </ul>
      <a href="#waitlist"
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{
          marginTop: "auto", textAlign: "center", padding: "13px 22px",
          borderRadius: "var(--radius-pill)", fontSize: 14, fontWeight: 600, textDecoration: "none",
          background: accentCta ? "var(--terracotta)" : "transparent",
          color: accentCta ? "#fff" : "var(--ink)",
          border: accentCta ? "1px solid var(--terracotta)" : "1px solid var(--border-outline-btn)",
          opacity: hover ? 0.85 : 1, transition: "opacity 0.2s",
        }}>{cta}</a>
    </div>
  );
}
