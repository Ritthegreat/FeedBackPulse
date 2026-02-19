export default function SummaryCards({ summary }) {
  if (!summary) return null;

  const sentimentColor =
    summary.average_sentiment > 0.05
      ? "#10b981"
      : summary.average_sentiment < -0.05
        ? "#ef4444"
        : "#f59e0b";

  const cards = [
    {
      label: "Total Submissions",
      value: summary.total_submissions.toLocaleString(),
      icon: "📊",
      color: "#6366f1",
    },
    {
      label: "Avg Rating",
      value: `${summary.average_rating} / 5`,
      icon: "⭐",
      color: "#f59e0b",
    },
    {
      label: "Avg Sentiment",
      value: summary.average_sentiment.toFixed(3),
      icon: summary.average_sentiment >= 0 ? "😊" : "😟",
      color: sentimentColor,
    },
    {
      label: "Positive",
      value: summary.sentiment_distribution?.positive || 0,
      icon: "👍",
      color: "#10b981",
    },
    {
      label: "Negative",
      value: summary.sentiment_distribution?.negative || 0,
      icon: "👎",
      color: "#ef4444",
    },
    {
      label: "Neutral",
      value: summary.sentiment_distribution?.neutral || 0,
      icon: "😐",
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className="summary-card">
          <div className="card-icon">{card.icon}</div>
          <div className="card-info">
            <span className="card-value" style={{ color: card.color }}>
              {card.value}
            </span>
            <span className="card-label">{card.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
