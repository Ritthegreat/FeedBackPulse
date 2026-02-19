import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";

export default function SentimentChart({ data }) {
  if (!data || data.length === 0) return <p className="empty">No sentiment data yet.</p>;

  const formatted = data.map((d) => ({
    ...d,
    avg_sentiment: parseFloat(d.avg_sentiment.toFixed(3)),
    date: d.date.slice(5),
  }));

  return (
    <div className="chart-container">
      <h2>Sentiment Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formatted} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
          <YAxis domain={[-1, 1]} stroke="#9ca3af" fontSize={12} />
          <Tooltip
            contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}
            labelStyle={{ color: "#e5e7eb" }}
          />
          <ReferenceLine y={0} stroke="#6b7280" strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="avg_sentiment"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ fill: "#6366f1", r: 4 }}
            activeDot={{ r: 6 }}
            name="Avg Sentiment"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
