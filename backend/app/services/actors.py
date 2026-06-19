"""Actor queries: filter by movie or genre, search, and detail loading."""

from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from app.models import Actor, Genre, Movie


def list_actors(
    db: Session,
    *,
    movie_id: int | None = None,
    genre_id: int | None = None,
    search: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[Actor], int]:
    """Return a page of actors matching the filters, plus the total count.

    ``movie_id`` keeps actors who appear in that movie; ``genre_id`` keeps
    actors who appear in at least one movie of that genre.
    """
    base = select(Actor)
    if movie_id is not None:
        base = base.where(Actor.movies.any(Movie.id == movie_id))
    if genre_id is not None:
        base = base.where(Actor.movies.any(Movie.genres.any(Genre.id == genre_id)))
    if search:
        base = base.where(Actor.name.ilike(f"%{search}%"))

    total = db.scalar(select(func.count()).select_from(base.subquery())) or 0

    stmt = (
        base.order_by(Actor.name, Actor.id)
        .offset((page - 1) * page_size)
        .limit(page_size)
    )
    return list(db.scalars(stmt).all()), total


def get_actor(db: Session, actor_id: int) -> Actor | None:
    """Load a single actor with their movies (and each movie's genres/director)."""
    stmt = (
        select(Actor)
        .where(Actor.id == actor_id)
        .options(
            selectinload(Actor.movies).selectinload(Movie.genres),
            selectinload(Actor.movies).selectinload(Movie.director),
        )
    )
    return db.scalars(stmt).first()
