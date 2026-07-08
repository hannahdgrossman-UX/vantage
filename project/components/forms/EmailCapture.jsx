import React, { useState } from "react";
import { Input } from "./Input.jsx";
import { Button } from "../buttons/Button.jsx";

export function EmailCapture({ cta = "Request early access", doneCta = "Requested ✓", confirmation = "You're on the list — we'll be in touch soon.", variant = "primary", onSubmit }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div>
      <form
        onSubmit={(e) => { e.preventDefault(); setDone(true); if (onSubmit) onSubmit(email); }}
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, maxWidth: 520, margin: "0 auto" }}
      >
        <Input type="email" required placeholder="you@example.com" value={email}
          onChange={(e) => setEmail(e.target.value)} style={{ flex: "1 1 240px" }} />
        <Button type="submit" variant={variant}>{done ? doneCta : cta}</Button>
      </form>
      {done && (
        <p style={{ margin: "14px 0 0", fontSize: 14, color: "var(--success)", fontWeight: 600, textAlign: "center", fontFamily: "var(--font-body)" }}>
          {confirmation}
        </p>
      )}
    </div>
  );
}
