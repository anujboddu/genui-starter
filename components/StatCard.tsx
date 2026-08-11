type Props = {
  label: string;
  value: string;
  trend?: "up" | "down" | "flat";
  trendLabel?: string;
};

const trendColor: Record<string, string> = {
  up: "#16a34a",
  down: "#dc2626",
  flat: "#6b7280",
};

const trendArrow: Record<string, string> = {
  up: "▲",
  down: "▼",
  flat: "▬",
};

export default function StatCard({ label, value, trend, trendLabel }: Props) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: "20px 24px",
        maxWidth: 280,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 600 }}>{value}</div>
      {trend && trendLabel && (
        <div style={{ fontSize: 13, color: trendColor[trend], marginTop: 6 }}>
          {trendArrow[trend]} {trendLabel}
        </div>
      )}
    </div>
  );
}
