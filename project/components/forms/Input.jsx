import React from "react";

export function Input({ style, ...rest }) {
  return (
    <input
      style={{
        padding: "15px 20px",
        borderRadius: "var(--radius-pill)",
        border: "1px solid var(--border-strong)",
        background: "var(--paper-raised)",
        fontSize: 15,
        fontFamily: "var(--font-body)",
        outline: "none",
        color: "var(--ink)",
        ...style,
      }}
      {...rest}
    />
  );
}
