"""Director queries: search, pagination, and detail loading."""

from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from app.models import Director, Movie


def list_directors(
    db: Session,
    *,
    search: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[Director], int]:
    """Return a page of directors (optionally name-filtered) plus total count."""
    base = select(Director)
    if search:
        base = base.where(Director.name.ilike(f"%{search}%"))

    total = db.scalar(select(func.count()).select_from(base.subquery())) or 0

    stmt = (
        base.order_by(Director.name, Director.id)
        .offset((page - 1) * page_size)
        .limit(page_size)
    )
    return list(db.scalars(stmt).all()), total


def get_director(db: Session, director_id: int) -> Director | None:
    """Load a single director with the movies they directed."""
    stmt = (
        select(Director)
        .where(Director.id == director_id)
        .options(
            selectinload(Director.movies).selectinload(Movie.genres),
            selectinload(Director.movies).selectinload(Movie.director),
        )
    )
    return db.scalars(stmt).first()
