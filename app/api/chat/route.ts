import { uiTools, demoData } from "@/lib/tools";

function chooseTool(message: string) {
  const normalized = message.toLowerCase();
console.log('normalized', normalized)
  if (normalized.includes("ticket") || normalized.includes("open tickets") || normalized.includes("support")) {
    return {
      name: "render_data_table",
      input: {
        title: "Open Tickets",
        columns: demoData.openTickets.columns,
        rows: demoData.openTickets.rows,
      },
    };
  }

  if (normalized.includes("region") || normalized.includes("revenue by region") || normalized.includes("regions")) {
    return {
      name: "render_bar_chart",
      input: {
        title: "Revenue by Region",
        data: demoData.revenueByRegion,
      },
    };
  }

  if (normalized.includes("q3 revenue") || normalized.includes("revenue") || normalized.includes("q3") || normalized.includes("headline")) {
    return {
      name: "render_stat_card",
      input: {
        label: "Q3 Revenue",
        value: demoData.q3Revenue.value,
        trend: demoData.q3Revenue.trend,
        trendLabel: demoData.q3Revenue.trendLabel,
      },
    };
  }

  return {
    name: "render_stat_card",
    input: {
      label: "No matching data",
      value: "N/A",
    },
  };
}

export async function POST(req: Request) {
  const { message } = await req.json();
  const toolCall = chooseTool(message ?? "");
  console.log('toolCall', toolCall)
  return Response.json({ toolCalls: [toolCall] });
}
