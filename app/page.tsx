"use client";

import { useState } from "react";
import ToolRenderer, { type ToolCall } from "@/components/ToolRenderer";

type Turn = {
  query: string;
  calls: ToolCall[];
};

const SUGGESTIONS = [
  "How's Q3 revenue looking?",
  "Show me revenue by region",
  "What tickets are open right now?",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask(q: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? data?.message ?? "Request failed");
      }
      setTurns((prev) => [
        ...prev,
        { query: q, calls: Array.isArray(data.toolCalls) ? data.toolCalls : [] },
      ]);
      setQuery("");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  console.log('turns', turns)

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "48px 24px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>GenUI Starter</h1>
      <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 24 }}>
        Ask a question. Claude picks a component from the catalog and fills it with data
        instead of answering in prose.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && query && ask(query)}
          placeholder="Ask about revenue, regions, or open tickets..."
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 8,
            border: "1px solid #d1d5db",
            fontSize: 14,
          }}
        />
        <button
          onClick={() => query && ask(query)}
          disabled={loading}
          style={{
            padding: "10px 18px",
            borderRadius: 8,
            border: "none",
            background: "#4f46e5",
            color: "white",
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          {loading ? "..." : "Ask"}
        </button>
      </div>
      {error ? (
        <div style={{ color: "#b91c1c", marginBottom: 16, fontSize: 13 }}>
          {error}
        </div>
      ) : null}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => ask(s)}
            style={{
              fontSize: 12,
              padding: "6px 10px",
              borderRadius: 999,
              border: "1px solid #e5e7eb",
              background: "white",
              cursor: "pointer",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {turns
          .slice()
          .reverse()
          .map((turn, i) => (
            <div key={i}>
              <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>
                "{turn.query}"
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {turn.calls.map((call, j) => (
                  <ToolRenderer key={j} call={call} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}
