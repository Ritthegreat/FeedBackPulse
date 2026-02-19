import sqlite3
import os
import json
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "feedback.db")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_name TEXT NOT NULL,
            category TEXT NOT NULL,
            rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
            comment TEXT NOT NULL,
            sentiment_score REAL NOT NULL,
            sentiment_label TEXT NOT NULL,
            keywords TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()


def insert_feedback(data: dict) -> dict:
    conn = get_connection()
    cursor = conn.execute(
        """INSERT INTO feedback (user_name, category, rating, comment, sentiment_score, sentiment_label, keywords, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            data["user_name"],
            data["category"],
            data["rating"],
            data["comment"],
            data["sentiment_score"],
            data["sentiment_label"],
            json.dumps(data["keywords"]),
            data["created_at"],
        ),
    )
    conn.commit()
    row_id = cursor.lastrowid
    conn.close()
    return {**data, "id": row_id}


def get_all_feedback(limit: int = 100, offset: int = 0) -> list[dict]:
    conn = get_connection()
    rows = conn.execute(
        "SELECT * FROM feedback ORDER BY created_at DESC LIMIT ? OFFSET ?",
        (limit, offset),
    ).fetchall()
    conn.close()
    results = []
    for r in rows:
        d = dict(r)
        d["keywords"] = json.loads(d["keywords"])
        results.append(d)
    return results


def get_feedback_count() -> int:
    conn = get_connection()
    count = conn.execute("SELECT COUNT(*) FROM feedback").fetchone()[0]
    conn.close()
    return count


def get_sentiment_over_time() -> list[dict]:
    conn = get_connection()
    rows = conn.execute("""
        SELECT DATE(created_at) as date,
               AVG(sentiment_score) as avg_sentiment,
               COUNT(*) as count
        FROM feedback
        GROUP BY DATE(created_at)
        ORDER BY date
    """).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def get_keyword_frequencies(top_n: int = 20) -> list[dict]:
    conn = get_connection()
    rows = conn.execute("SELECT keywords FROM feedback").fetchall()
    conn.close()

    freq: dict[str, int] = {}
    for row in rows:
        for kw in json.loads(row["keywords"]):
            freq[kw] = freq.get(kw, 0) + 1

    sorted_kw = sorted(freq.items(), key=lambda x: x[1], reverse=True)[:top_n]
    return [{"keyword": k, "count": v} for k, v in sorted_kw]


def get_category_breakdown() -> list[dict]:
    conn = get_connection()
    rows = conn.execute("""
        SELECT category, COUNT(*) as count, AVG(sentiment_score) as avg_sentiment, AVG(rating) as avg_rating
        FROM feedback
        GROUP BY category
        ORDER BY count DESC
    """).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def get_sentiment_distribution() -> dict:
    conn = get_connection()
    rows = conn.execute("""
        SELECT sentiment_label, COUNT(*) as count
        FROM feedback
        GROUP BY sentiment_label
    """).fetchall()
    conn.close()
    return {r["sentiment_label"]: r["count"] for r in rows}
