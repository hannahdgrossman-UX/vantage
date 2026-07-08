import React from "react";
import { SourceChip } from "../chips/SourceChip.jsx";
import { Tag } from "../chips/Tag.jsx";

export function FeedItem({ color, letter, title, meta, tag }) {
  return (
    <div style={{
      display: "flex", gap: 12, alignItems: "center",
      background: "var(--paper)", border: "1px solid var(--border-soft)",
      borderRadius: "var(--radius-item)", padding: "12px 14px", fontFamily: "var(--font-body)",
    }}>
      <SourceChip color={color} letter={letter} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "var(--ink)" }}>{title}</div>
        <div style={{ fontSize: 11.5, color: "var(--ink-muted)", marginTop: 2 }}>{meta}</div>
      </div>
      {tag && <Tag>{tag}</Tag>}
    </div>
  );
}
