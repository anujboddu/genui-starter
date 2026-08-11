# GenUI Starter

A minimal, catalog-driven Generative UI app. Ask a question in plain
English, and instead of getting a paragraph back, Claude picks a real React
component from a fixed catalog and fills it with data.

This is the same pattern production GenUI tools (CopilotKit, A2UI, Thesys)
build on top of, stripped down to the bare mechanics so you can see exactly
how it works before adopting a framework.

## How it fits together

```
You type a question
      │
      ▼
app/page.tsx  ──POST──▶  app/api/chat/route.ts
                              │
                              ▼
                    Claude (with tool catalog
                     from lib/tools.ts)
                              │
                              ▼
                  tool_use blocks come back:
                  { name: "render_bar_chart",
                    input: { title, data } }
                              │
                              ▼
              components/ToolRenderer.tsx maps
              the name → a real React component
                              │
                              ▼
              StatCard / BarChart / DataTable
                    renders on screen
```

Claude never writes HTML, CSS, or JS. It only ever returns arguments that
match one of the three JSON schemas in `lib/tools.ts`. `ToolRenderer.tsx`
is the only place those arguments become real UI, and every branch is a
component you wrote — that's the whole security model in one file.

## Files worth reading, in order

1. **`lib/tools.ts`** — the component catalog, described as Anthropic tool
   schemas. This is "the GenUI part." Whatever you put here is the entire
   set of things Claude is allowed to render.
2. **`app/api/chat/route.ts`** — sends the user's message plus the catalog
   to Claude, forces a tool call with `tool_choice: { type: "any" }`, and
   hands back whichever `tool_use` blocks come out.
3. **`components/ToolRenderer.tsx`** — the trust boundary. Tool name in,
   real React component out.
4. **`components/StatCard.tsx` / `BarChart.tsx` / `DataTable.tsx`** — the
   actual catalog components. Add a fourth one and a matching tool schema
   to extend the app.
5. **`app/page.tsx`** — the chat UI that ties it together.

## Setup

```bash
npm install
cp .env.example .env.local   # then paste in your Anthropic API key
npm run dev
```

Open http://localhost:3000 and try the suggested questions, or ask your
own — try something the data can't answer and watch it fall back to the
"N/A" stat card instead of making something up.

## Where to take it from here

- **Swap the in-memory `demoData` for a real data source.** In
  `route.ts`, once you know which tool Claude picked, call your actual
  API/DB before rendering — right now the data is just handed to Claude
  upfront for simplicity.
- **Add a fourth component** (a form, a line chart, a list) and its tool
  schema, and see how little else needs to change.
- **Try `tool_choice: "auto"`** instead of `"any"` and let Claude decide
  whether prose or a component fits better.
- **Look at MCP Apps** once this clicks — same idea, but the "components"
  can be entire external mini-apps that a host renders inline, which is
  closer to how multi-tool agent products are heading.
