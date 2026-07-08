import React from "react";

export function SectionHeading({ eyebrow, children, align = "left", onDark = false, maxWidth = 560 }) {
  return (
    <div style={{ textAlign: align, maxWidth: align === "center" ? undefined : maxWidth, margin: align === "center" ? "0 auto" : undefined }}>
      {eyebrow && (
        <p style={{
          fontSize: "var(--eyebrow-size)", letterSpacing: "var(--eyebrow-tracking)", textTransform: "uppercase",
          color: onDark ? "var(--peach)" : "var(--terracotta)", fontWeight: 700, margin: "0 0 16px",
          fontFamily: "var(--font-body)",
        }}>{eyebrow}</p>
      )}
      <h2 style={{
        fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--text-h2)",
        letterSpacing: "var(--tracking-display)", lineHeight: 1.12, margin: 0,
        color: onDark ? "var(--on-dark)" : "var(--ink)",
      }}>{children}</h2>
    </div>
  );
}
