from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from datetime import datetime

from .database import (
    init_db,
    insert_feedback,
    get_all_feedback,
    get_feedback_count,
    get_sentiment_over_time,
    get_keyword_frequencies,
    get_category_breakdown,
    get_sentiment_distribution,
)
from .analytics import analyze_sentiment, extract_keywords

app = FastAPI(title="FeedbackPulse API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class FeedbackCreate(BaseModel):
    user_name: str = Field(..., min_length=1, max_length=100)
    category: str = Field(..., min_length=1, max_length=50)
    rating: int = Field(..., ge=1, le=5)
    comment: str = Field(..., min_length=1, max_length=2000)


class FeedbackResponse(BaseModel):
    id: int
    user_name: str
    category: str
    rating: int
    comment: str
    sentiment_score: float
    sentiment_label: str
    keywords: list[str]
    created_at: str


@app.on_event("startup")
def startup():
    init_db()


@app.post("/api/feedback", response_model=FeedbackResponse)
def submit_feedback(body: FeedbackCreate):
    sentiment = analyze_sentiment(body.comment)
    keywords = extract_keywords(body.comment)

    data = {
        "user_name": body.user_name,
        "category": body.category,
        "rating": body.rating,
        "comment": body.comment,
        "sentiment_score": sentiment["score"],
        "sentiment_label": sentiment["label"],
        "keywords": keywords,
        "created_at": datetime.utcnow().isoformat(),
    }

    result = insert_feedback(data)
    return FeedbackResponse(**result)


@app.get("/api/feedback", response_model=list[FeedbackResponse])
def list_feedback(
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
):
    return get_all_feedback(limit, offset)


@app.get("/api/analytics/summary")
def analytics_summary():
    count = get_feedback_count()
    sentiment_dist = get_sentiment_distribution()
    categories = get_category_breakdown()

    all_fb = get_all_feedback(limit=10000)
    avg_rating = sum(f["rating"] for f in all_fb) / len(all_fb) if all_fb else 0
    avg_sentiment = sum(f["sentiment_score"] for f in all_fb) / len(all_fb) if all_fb else 0

    return {
        "total_submissions": count,
        "average_rating": round(avg_rating, 2),
        "average_sentiment": round(avg_sentiment, 4),
        "sentiment_distribution": sentiment_dist,
        "categories": categories,
    }


@app.get("/api/analytics/sentiment")
def analytics_sentiment():
    return get_sentiment_over_time()


@app.get("/api/analytics/keywords")
def analytics_keywords(top_n: int = Query(20, ge=1, le=100)):
    return get_keyword_frequencies(top_n)


@app.get("/api/health")
def health():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}
