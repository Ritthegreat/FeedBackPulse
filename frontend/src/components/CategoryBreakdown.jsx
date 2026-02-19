import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function CategoryBreakdown({ categories }) {
  if (!categories || categories.length === 0) return null;

  const data = categories.map((c) => ({
    ...c,
    avg_sentiment: parseFloat(c.avg_sentiment.toFixed(3)),
    avg_rating: parseFloat(c.avg_rating.toFixed(2)),
  }));

  return (
    <div className="chart-container">
      <h2>Feedback by Category</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="category"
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
          <Bar dataKey="count" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Submissions" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
