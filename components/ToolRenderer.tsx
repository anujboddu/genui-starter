import StatCard from "./StatCard";
import BarChart from "./BarChart";
import DataTable from "./DataTable";

export type ToolCall = {
  name: string;
  input: Record<string, unknown>;
};

/**
 * This is the trust boundary of the whole app.
 *
 * Claude never returns markup. It returns a tool name plus arguments that
 * matched one of the JSON schemas in lib/tools.ts. This switch is the only
 * place those arguments turn into real React elements, and every branch is
 * a component YOU wrote and control. If Claude names a tool that isn't
 * here, or sends malformed input, we render a plain fallback instead of
 * guessing — never eval, never dangerouslySetInnerHTML.
 */
export default function ToolRenderer({ call }: { call: ToolCall }) {
  switch (call.name) {
    case "render_stat_card":
      return (
        <StatCard
          label={String(call.input.label ?? "")}
          value={String(call.input.value ?? "")}
          trend={call.input.trend as "up" | "down" | "flat" | undefined}
          trendLabel={call.input.trendLabel as string | undefined}
        />
      );

    case "render_bar_chart":
      return (
        <BarChart
          title={call.input.title as string | undefined}
          data={(call.input.data as { label: string; value: number }[]) ?? []}
        />
      );

    case "render_data_table":
      return (
        <DataTable
          title={call.input.title as string | undefined}
          columns={(call.input.columns as string[]) ?? []}
          rows={(call.input.rows as string[][]) ?? []}
        />
      );

    default:
      return (
        <div style={{ color: "#dc2626", fontSize: 13, fontFamily: "system-ui, sans-serif" }}>
          Unknown component requested: {call.name}
        </div>
      );
  }
}
