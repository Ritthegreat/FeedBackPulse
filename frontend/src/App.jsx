import { useState, useEffect, useCallback } from "react";
import SummaryCards from "./components/SummaryCards";
import SentimentChart from "./components/SentimentChart";
import KeywordChart from "./components/KeywordChart";
import CategoryBreakdown from "./components/CategoryBreakdown";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackTable from "./components/FeedbackTable";
import { getSummary, getSentimentTrend, getKeywords, getFeedback } from "./api";

export default function App() {
  const [summary, setSummary] = useState(null);
  const [sentimentData, setSentimentData] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [s, st, kw, fb] = await Promise.all([
        getSummary(),
        getSentimentTrend(),
        getKeywords(),
        getFeedback(50),
      ]);
      setSummary(s);
      setSentimentData(st);
      setKeywords(kw);
      setFeedback(fb);
    } catch (err) {
      setError("Failed to connect to API. Make sure the backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>
            <span className="logo-icon">◉</span> FeedbackPulse
          </h1>
          <p>User Feedback & Insights Platform</p>
        </div>
        <nav className="tabs">
          <button
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={activeTab === "submit" ? "active" : ""}
            onClick={() => setActiveTab("submit")}
          >
            Submit Feedback
          </button>
          <button
            className={activeTab === "history" ? "active" : ""}
            onClick={() => setActiveTab("history")}
          >
            All Feedback
          </button>
        </nav>
      </header>

      <main className="main">
        {error && <div className="error-banner">{error}</div>}

        {loading && <div className="loading">Loading data...</div>}

        {!loading && activeTab === "dashboard" && (
          <>
            <SummaryCards summary={summary} />
            <div className="charts-row">
              <SentimentChart data={sentimentData} />
              <KeywordChart data={keywords} />
            </div>
            <CategoryBreakdown categories={summary?.categories} />
            <FeedbackTable feedback={feedback.slice(0, 10)} />
          </>
        )}

        {!loading && activeTab === "submit" && (
          <FeedbackForm onSubmitted={loadData} />
        )}

        {!loading && activeTab === "history" && (
          <FeedbackTable feedback={feedback} />
        )}
      </main>

      <footer className="footer">
        <p>FeedbackPulse &mdash; Built with React, FastAPI, and VADER Sentiment Analysis</p>
      </footer>
    </div>
  );
}
