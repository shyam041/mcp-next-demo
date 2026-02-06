"use client";

import { useState } from "react";

export default function AddNumbersInput({
  addNumbers,
}: {
  addNumbers: () => Promise<string>;
}) {
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    const res = await addNumbers();
    setResult(res);
    setLoading(false);
  }

  return (
    <main style={{ padding: 30 }}>
      <h1>MCP + Next.js Demo</h1>

      <button onClick={handleClick}>Call MCP Tool (2 + 3)</button>

      {loading && <p>Calling MCP server...</p>}
      {result && <p>Result from MCP Server: {result}</p>}
    </main>
  );
}
