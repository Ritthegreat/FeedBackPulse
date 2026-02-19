const sentimentBadge = (label) => {
  const colors = { positive: "#10b981", negative: "#ef4444", neutral: "#f59e0b" };
  return (
    <span className="badge" style={{ background: colors[label] || "#6b7280" }}>
      {label}
    </span>
  );
};

const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

export default function FeedbackTable({ feedback }) {
  if (!feedback || feedback.length === 0) return <p className="empty">No feedback yet.</p>;

  return (
    <div className="table-container">
      <h2>Recent Feedback</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Sentiment</th>
              <th>Keywords</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {feedback.map((fb) => (
              <tr key={fb.id}>
                <td>{fb.user_name}</td>
                <td><span className="category-tag">{fb.category}</span></td>
                <td className="stars">{stars(fb.rating)}</td>
                <td className="comment-cell">{fb.comment}</td>
                <td>{sentimentBadge(fb.sentiment_label)}</td>
                <td className="keywords-cell">
                  {fb.keywords.map((kw) => (
                    <span key={kw} className="keyword-tag">{kw}</span>
                  ))}
                </td>
                <td className="date-cell">{fb.created_at.slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
