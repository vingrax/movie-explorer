"""Idempotent database seeding from the curated ``seed_data.json`` dataset.

Directors and actors are created on first reference (deduplicated by name) so
the JSON only has to list the facts about each movie. Reviews are mock data,
generated deterministically from the movie title so the dataset stays compact
while every detail page still shows a few reviews.
"""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Actor, Director, Genre, Movie, Review

DATA_FILE = Path(__file__).parent / "seed_data.json"

_REVIEW_AUTHORS = [
    "CinemaSeeker",
    "ReelTalkRae",
    "PopcornPundit",
    "FrameByFrame",
    "TheLateMatinee",
    "SilverScreenSam",
    "DirectorsCutDan",
    "FirstRowFan",
]

_REVIEW_SNIPPETS = [
    "An unforgettable experience from start to finish.",
    "Beautifully shot and superbly acted.",
    "A little long in places, but the payoff is worth it.",
    "Stays with you long after the credits roll.",
    "Ambitious, bold, and endlessly rewatchable.",
    "Not flawless, but undeniably memorable.",
    "The performances elevate every single scene.",
    "A modern classic that earns its reputation.",
]


def _generate_reviews(title: str, rating: float) -> list[dict]:
    """Return 2-3 deterministic mock reviews for a movie.

    Using a hash of the title as the seed keeps the data stable across reseeds
    while still varying authors, comments, and scores between movies.
    """
    digest = int(hashlib.sha256(title.encode("utf-8")).hexdigest(), 16)
    count = 2 + (digest % 2)  # 2 or 3 reviews
    reviews: list[dict] = []
    for i in range(count):
        snippet = _REVIEW_SNIPPETS[(digest >> (i * 4)) % len(_REVIEW_SNIPPETS)]
        author = _REVIEW_AUTHORS[(digest >> (i * 8)) % len(_REVIEW_AUTHORS)]
        delta = ((digest >> (i * 3)) % 15) / 10.0 - 0.7  # roughly -0.7 .. +0.7
        score = max(0.0, min(10.0, round(rating + delta, 1)))
        reviews.append({"author": author, "score": score, "comment": snippet})
    return reviews


def seed_database(db: Session) -> None:
    """Populate the database from the seed file, unless it already has movies."""
    already_seeded = db.scalar(select(func.count()).select_from(Movie))
    if already_seeded:
        return

    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))

    genres: dict[str, Genre] = {}
    for name in data["genres"]:
        genre = Genre(name=name)
        genres[name] = genre
        db.add(genre)

    directors: dict[str, Director] = {}
    actors: dict[str, Actor] = {}

    def get_genre(name: str) -> Genre:
        if name not in genres:
            genres[name] = Genre(name=name)
            db.add(genres[name])
        return genres[name]

    def get_director(name: str) -> Director:
        if name not in directors:
            directors[name] = Director(
                name=name, bio=f"{name} is an acclaimed film director."
            )
            db.add(directors[name])
        return directors[name]

    def get_actor(name: str) -> Actor:
        if name not in actors:
            actors[name] = Actor(name=name, bio=f"{name} is a celebrated screen actor.")
            db.add(actors[name])
        return actors[name]

    for entry in data["movies"]:
        movie = Movie(
            title=entry["title"],
            release_year=entry["release_year"],
            synopsis=entry.get("synopsis"),
            runtime=entry.get("runtime"),
            rating=entry.get("rating", 0.0),
            vote_count=entry.get("vote_count", 0),
            director=get_director(entry["director"]) if entry.get("director") else None,
            genres=[get_genre(name) for name in entry.get("genres", [])],
            actors=[get_actor(name) for name in entry.get("actors", [])],
        )
        for review in _generate_reviews(entry["title"], entry.get("rating", 7.0)):
            movie.reviews.append(Review(**review))
        db.add(movie)

    db.commit()
