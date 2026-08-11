/**
 * This file is the whole idea of "catalog-driven GenUI" in one place.
 *
 * Instead of asking Claude to write HTML/CSS/JS (unsafe, and it drifts from
 * your design system), we give Claude a fixed catalog of UI components it's
 * allowed to render, described as "tools" with strict JSON schemas.
 *
 * Claude never draws pixels. It just decides:
 *   1. which component best answers the user's question, and
 *   2. what props to pass it.
 *
 * Your frontend (see components/ToolRenderer.tsx) maps the tool name Claude
 * picked to the real React component and renders it with the validated
 * props. That's the entire trust boundary — Claude can only ever produce
 * data that matches one of these schemas, never arbitrary markup or code.
 */

type Tool = {
  name: string;
  description: string;
  input_schema: object;
};

export const uiTools: Tool[] = [
  {
    name: "render_stat_card",
    description:
      "Show a single headline number with a label and optional trend, e.g. 'Revenue: $2.1M, up 12%'. Use this when the user asks about one specific metric.",
    input_schema: {
      type: "object",
      properties: {
        label: { type: "string", description: "Short label for the stat, e.g. 'Q3 Revenue'" },
        value: { type: "string", description: "The headline value to display, e.g. '$2.1M'" },
        trend: {
          type: "string",
          enum: ["up", "down", "flat"],
          description: "Direction of change vs. the prior period, if known",
        },
        trendLabel: {
          type: "string",
          description: "Short description of the trend, e.g. '+12% vs Q2'",
        },
      },
      required: ["label", "value"],
    },
  },
  {
    name: "render_bar_chart",
    description:
      "Show a simple bar chart comparing values across categories, e.g. revenue by region or tasks by status. Use this whenever the user wants to compare several numbers side by side.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Chart title" },
        data: {
          type: "array",
          description: "The bars to render",
          items: {
            type: "object",
            properties: {
              label: { type: "string" },
              value: { type: "number" },
            },
            required: ["label", "value"],
          },
        },
      },
      required: ["title", "data"],
    },
  },
  {
    name: "render_data_table",
    description:
      "Show tabular data with named columns, e.g. a list of open tickets, invoices, or team members. Use this for anything list-shaped with more than one attribute per row.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string" },
        columns: {
          type: "array",
          items: { type: "string" },
          description: "Column headers, in display order",
        },
        rows: {
          type: "array",
          description: "Each row is an array of cell values, matching the columns order",
          items: {
            type: "array",
            items: { type: "string" },
          },
        },
      },
      required: ["columns", "rows"],
    },
  },
];

/**
 * The demo "database" this toy app pulls from. In a real project this is
 * where you'd call out to your actual data layer (GraphQL, REST, a DB
 * query) once Claude decides which tool it wants and with what filters.
 * Keeping it in-memory here so the project runs with zero external deps.
 */
export const demoData = {
  revenueByRegion: [
    { label: "West", value: 820 },
    { label: "Central", value: 540 },
    { label: "East", value: 690 },
    { label: "South", value: 410 },
  ],
  openTickets: {
    columns: ["ID", "Title", "Owner", "Status"],
    rows: [
      ["1042", "Renewal quote stuck in review", "Priya", "In progress"],
      ["1039", "Payment portal 500 error", "Anuj", "Open"],
      ["1031", "Claims form validation bug", "Marcus", "Blocked"],
      ["1027", "Add MFA to agent login", "Priya", "Open"],
    ],
  },
  q3Revenue: { value: "$2.46M", trend: "up" as const, trendLabel: "+9% vs Q2" },
};
