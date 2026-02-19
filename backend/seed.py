"""Seed the database with ~200 realistic feedback entries spanning the past 30 days."""

import sys
import os
import random
from datetime import datetime, timedelta

sys.path.insert(0, os.path.dirname(__file__))

from app.database import init_db, insert_feedback
from app.analytics import analyze_sentiment, extract_keywords

NAMES = [
    "Alice Johnson", "Bob Smith", "Carol White", "David Lee", "Emma Davis",
    "Frank Miller", "Grace Kim", "Henry Park", "Iris Chen", "Jack Wilson",
    "Karen Brown", "Liam Garcia", "Mia Rodriguez", "Noah Martinez", "Olivia Taylor",
    "Paul Anderson", "Quinn Thomas", "Rachel Moore", "Sam Jackson", "Tina Harris",
]

CATEGORIES = ["UI/UX", "Performance", "Features", "Bug Report", "Onboarding", "Pricing", "Support"]

POSITIVE_COMMENTS = [
    "The new dashboard design is fantastic! Everything is so much easier to find now.",
    "I love how fast the app loads. Great performance improvements!",
    "The search feature works perfectly. Exactly what I needed.",
    "Customer support was incredibly helpful and resolved my issue in minutes.",
    "The onboarding process was smooth and intuitive. Great first impression!",
    "Really impressed with the recent update. The UI feels modern and clean.",
    "Exporting data to CSV works flawlessly. Saves me so much time.",
    "The mobile experience is excellent. Works great on my phone.",
    "Notifications are well-timed and not overwhelming. Good balance.",
    "The pricing is very fair for the value provided. Happy customer!",
    "Love the dark mode feature. My eyes thank you!",
    "The analytics page gives me exactly the insights I need.",
    "Integration with Slack was seamless. Took less than 2 minutes.",
    "The drag-and-drop interface is intuitive and fun to use.",
    "Page load times have improved dramatically. Feels instant now.",
    "The collaboration features make teamwork so much easier.",
    "Filtering and sorting options are powerful yet simple.",
    "The tutorial videos were very helpful for getting started.",
    "Auto-save feature has prevented data loss multiple times. Lifesaver!",
    "The API documentation is thorough and well-organized.",
]

NEGATIVE_COMMENTS = [
    "The app crashes frequently when I try to upload large files.",
    "Search is broken. It returns irrelevant results most of the time.",
    "The new update removed features I used daily. Very frustrating.",
    "Loading times are terrible. I have to wait 10+ seconds for each page.",
    "Customer support took 3 days to respond. Unacceptable.",
    "The pricing increase doesn't match the value. Considering alternatives.",
    "Too many bugs in the latest release. Feels rushed and untested.",
    "The mobile app is nearly unusable. Buttons are tiny and overlap.",
    "Login keeps failing randomly. Have to reset password constantly.",
    "The export feature is broken and produces corrupted files.",
    "Notifications are excessive and there's no way to customize them.",
    "The onboarding is confusing. I had no idea where to start.",
    "Data sync between devices is unreliable and loses changes.",
    "The UI redesign is a step backward. Hard to navigate now.",
    "Performance has degraded significantly after the last update.",
]

NEUTRAL_COMMENTS = [
    "The app works as expected. Nothing special but gets the job done.",
    "Average experience. Some features are good, others need work.",
    "It's okay for the price point. Not the best but not terrible either.",
    "The update didn't change much for my workflow.",
    "Some things improved, some things got worse with the new version.",
    "Standard functionality. Does what it says on the tin.",
    "Been using it for a month. It's functional but unremarkable.",
    "The app meets basic requirements but lacks advanced features.",
    "Neutral experience overall. Works for simple tasks.",
    "It's a decent tool. Nothing to complain about but nothing exciting.",
]


def generate_feedback(num_entries: int = 200):
    init_db()
    now = datetime.utcnow()
    entries = []

    for i in range(num_entries):
        days_ago = random.randint(0, 30)
        hours_ago = random.randint(0, 23)
        created_at = now - timedelta(days=days_ago, hours=hours_ago)

        roll = random.random()
        if roll < 0.45:
            comment = random.choice(POSITIVE_COMMENTS)
            rating = random.randint(4, 5)
        elif roll < 0.75:
            comment = random.choice(NEGATIVE_COMMENTS)
            rating = random.randint(1, 2)
        else:
            comment = random.choice(NEUTRAL_COMMENTS)
            rating = random.randint(2, 4)

        sentiment = analyze_sentiment(comment)
        keywords = extract_keywords(comment)

        data = {
            "user_name": random.choice(NAMES),
            "category": random.choice(CATEGORIES),
            "rating": rating,
            "comment": comment,
            "sentiment_score": sentiment["score"],
            "sentiment_label": sentiment["label"],
            "keywords": keywords,
            "created_at": created_at.isoformat(),
        }

        insert_feedback(data)
        entries.append(data)

    print(f"Seeded {num_entries} feedback entries.")
    pos = sum(1 for e in entries if e["sentiment_label"] == "positive")
    neg = sum(1 for e in entries if e["sentiment_label"] == "negative")
    neu = sum(1 for e in entries if e["sentiment_label"] == "neutral")
    print(f"  Positive: {pos}, Negative: {neg}, Neutral: {neu}")


if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    generate_feedback(count)
