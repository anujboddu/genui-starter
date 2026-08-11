type Props = {
  title?: string;
  columns: string[];
  rows: string[][];
};

export default function DataTable({ title, columns, rows }: Props) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 20,
        maxWidth: 640,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {title && <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{title}</div>}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: "left",
                  padding: "6px 10px",
                  borderBottom: "2px solid #e5e7eb",
                  color: "#6b7280",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} style={{ padding: "6px 10px", borderBottom: "1px solid #f3f4f6" }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
