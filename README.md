# FeedbackPulse - User Feedback & Insights Platform

A full-stack feedback management system with real-time sentiment analysis, keyword extraction, and an analytics dashboard.

**Stack:** React, Python (FastAPI), SQLite, VADER Sentiment Analysis, Recharts

## Quick Start

### 1. Backend

```bash
cd backend
pip install -r requirements.txt

# Seed sample data (200 entries)
python seed.py

# Start the API server
uvicorn app.main:app --reload --port 8000
```

API runs at `http://localhost:8000`. Interactive docs at `http://localhost:8000/docs`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Dashboard runs at `http://localhost:5173`.

## Features

- **Feedback Submission** - Users submit feedback with name, category, rating, and comment
- **Sentiment Analysis** - VADER-based sentiment scoring on every submission
- **Keyword Extraction** - Automatic keyword extraction from feedback text
- **Dashboard** - Summary cards, sentiment trend chart, keyword frequency chart, category breakdown
- **Analytics API** - Aggregated sentiment over time, top keywords, category breakdown

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/feedback` | Submit new feedback |
| GET | `/api/feedback` | List feedback (paginated) |
| GET | `/api/analytics/summary` | Summary stats |
| GET | `/api/analytics/sentiment` | Sentiment trend over time |
| GET | `/api/analytics/keywords` | Top keyword frequencies |
| GET | `/api/health` | Health check |
