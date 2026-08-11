type Props = {
  title?: string;
  data: { label: string; value: number }[];
};

export default function BarChart({ title, data }: Props) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const barWidth = 48;
  const gap = 24;
  const chartHeight = 180;
  const width = data.length * (barWidth + gap);

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 20,
        maxWidth: 520,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {title && <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{title}</div>}
      <svg width={width} height={chartHeight + 30} role="img" aria-label={title}>
        {data.map((d, i) => {
          const barHeight = (d.value / max) * chartHeight;
          const x = i * (barWidth + gap);
          const y = chartHeight - barHeight;
          return (
            <g key={d.label}>
              <rect x={x} y={y} width={barWidth} height={barHeight} rx={4} fill="#4f46e5" />
              <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize={12} fill="#111827">
                {d.value}
              </text>
              <text
                x={x + barWidth / 2}
                y={chartHeight + 18}
                textAnchor="middle"
                fontSize={12}
                fill="#6b7280"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
