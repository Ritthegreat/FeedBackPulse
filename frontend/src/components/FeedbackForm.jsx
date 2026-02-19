import { useState } from "react";
import { submitFeedback } from "../api";

const CATEGORIES = ["UI/UX", "Performance", "Features", "Bug Report", "Onboarding", "Pricing", "Support"];

export default function FeedbackForm({ onSubmitted }) {
  const [form, setForm] = useState({
    user_name: "",
    category: CATEGORIES[0],
    rating: 5,
    comment: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "rating" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.user_name.trim() || !form.comment.trim()) {
      setMessage({ type: "error", text: "Name and comment are required." });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      await submitFeedback(form);
      setMessage({ type: "success", text: "Feedback submitted!" });
      setForm({ user_name: "", category: CATEGORIES[0], rating: 5, comment: "" });
      onSubmitted?.();
    } catch {
      setMessage({ type: "error", text: "Failed to submit feedback." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-form-container">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="user_name">Name</label>
            <input
              id="user_name"
              name="user_name"
              value={form.user_name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="rating">Rating</label>
            <select id="rating" name="rating" value={form.rating} onChange={handleChange}>
              {[1, 2, 3, 4, 5].map((r) => (
                <option key={r} value={r}>{"★".repeat(r)}{"☆".repeat(5 - r)}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="comment">Comment</label>
          <textarea
            id="comment"
            name="comment"
            value={form.comment}
            onChange={handleChange}
            placeholder="Share your feedback..."
            rows={3}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
        {message && (
          <p className={`form-message ${message.type}`}>{message.text}</p>
        )}
      </form>
    </div>
  );
}
