"use client";

import { useState } from "react";

export default function MathToolsUI({
  addNumbers,
  multiplyNumbers,
}: {
  addNumbers: () => Promise<string>;
  multiplyNumbers: () => Promise<string>;
}) {
  const [addResult, setAddResult] = useState<string | null>(null);
  const [multiplyResult, setMultiplyResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleAddClick() {
    setLoading(true);
    const res = await addNumbers();
    setAddResult(res);
    setLoading(false);
  }

  async function handleMultiplyClick() {
    setLoading(true);
    const res = await multiplyNumbers();
    setMultiplyResult(res);
    setLoading(false);
  }

  return (
    <main style={{ padding: 30 }}>
      <h1>MCP + Next.js Demo</h1>
      <p style={{ color: "#666", marginBottom: 30 }}>Test MCP tools via Next.js server actions</p>

      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        <div>
          <button onClick={handleAddClick} disabled={loading}>
            Call Add (2 + 3)
          </button>
          {addResult && <p style={{ marginTop: 10, color: "#00aa00" }}>Result: {addResult}</p>}
        </div>

        <div>
          <button onClick={handleMultiplyClick} disabled={loading}>
            Call Multiply (4 × 5)
          </button>
          {multiplyResult && <p style={{ marginTop: 10, color: "#0066ff" }}>Result: {multiplyResult}</p>}
        </div>
      </div>

      {loading && <p style={{ color: "#ff6600" }}>⏳ Calling MCP server...</p>}
    </main>
  );
}
