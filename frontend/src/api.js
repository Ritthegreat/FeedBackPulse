import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
});

export async function submitFeedback(data) {
  const res = await API.post("/api/feedback", data);
  return res.data;
}

export async function getFeedback(limit = 50, offset = 0) {
  const res = await API.get("/api/feedback", { params: { limit, offset } });
  return res.data;
}

export async function getSummary() {
  const res = await API.get("/api/analytics/summary");
  return res.data;
}

export async function getSentimentTrend() {
  const res = await API.get("/api/analytics/sentiment");
  return res.data;
}

export async function getKeywords(topN = 20) {
  const res = await API.get("/api/analytics/keywords", { params: { top_n: topN } });
  return res.data;
}
