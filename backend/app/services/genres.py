"""Genre queries."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Genre


def list_genres(db: Session) -> list[Genre]:
    """Return all genres, alphabetically (used to populate filter dropdowns)."""
    return list(db.scalars(select(Genre).order_by(Genre.name)).all())
