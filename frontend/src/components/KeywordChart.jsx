import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function KeywordChart({ data }) {
  if (!data || data.length === 0) return <p className="empty">No keyword data yet.</p>;

  const top12 = data.slice(0, 12);

  return (
    <div className="chart-container">
      <h2>Top Keywords</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={top12} margin={{ top: 10, right: 30, left: 0, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="keyword"
            stroke="#9ca3af"
            fontSize={11}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip
            contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}
            labelStyle={{ color: "#e5e7eb" }}
          />
          <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Occurrences" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
