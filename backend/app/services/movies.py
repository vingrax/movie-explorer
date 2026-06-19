"""Movie queries: filtering, sorting, pagination, and detail loading."""

from __future__ import annotations

from sqlalchemy import Select, func, select
from sqlalchemy.orm import Session, selectinload

from app.models import Actor, Genre, Movie

# Whitelisted sort fields. The public ``sort`` param accepts these names with an
# optional leading "-" for descending order (e.g. "-rating").
_SORT_FIELDS = {
    "title": Movie.title,
    "year": Movie.release_year,
    "rating": Movie.rating,
}


def _apply_sort(stmt: Select, sort: str | None) -> Select:
    """Apply ordering to a movie query, defaulting to title ascending.

    Unknown sort keys fall back to the default rather than erroring, so a bad
    value degrades gracefully instead of breaking the request.
    """
    field, descending = "title", False
    if sort:
        key = sort.strip()
        if key.startswith("-"):
            descending, key = True, key[1:]
        if key in _SORT_FIELDS:
            field = key
    column = _SORT_FIELDS[field]
    column = column.desc() if descending else column.asc()
    # Tie-break on id for a stable, deterministic order across pages.
    return stmt.order_by(column, Movie.id)


def list_movies(
    db: Session,
    *,
    genre_ids: list[int] | None = None,
    director_id: int | None = None,
    actor_id: int | None = None,
    year: int | None = None,
    search: str | None = None,
    sort: str | None = "title",
    page: int = 1,
    page_size: int = 20,
) -> tuple[list[Movie], int]:
    """Return a page of movies matching the filters, plus the total match count.

    Filters combine with AND. ``genre_ids`` matches movies tagged with *any* of
    the given genres. All filtering happens in the database, never in Python.
    """
    base = select(Movie)
    if genre_ids:
        base = base.where(Movie.genres.any(Genre.id.in_(genre_ids)))
    if director_id is not None:
        base = base.where(Movie.director_id == director_id)
    if actor_id is not None:
        base = base.where(Movie.actors.any(Actor.id == actor_id))
    if year is not None:
        base = base.where(Movie.release_year == year)
    if search:
        base = base.where(Movie.title.ilike(f"%{search}%"))

    total = db.scalar(select(func.count()).select_from(base.subquery())) or 0

    stmt = (
        _apply_sort(base, sort)
        .options(selectinload(Movie.genres), selectinload(Movie.director))
        .offset((page - 1) * page_size)
        .limit(page_size)
    )
    return list(db.scalars(stmt).all()), total


def get_movie(db: Session, movie_id: int) -> Movie | None:
    """Load a single movie with director, genres, cast, and reviews eagerly."""
    stmt = (
        select(Movie)
        .where(Movie.id == movie_id)
        .options(
            selectinload(Movie.director),
            selectinload(Movie.genres),
            selectinload(Movie.actors),
            selectinload(Movie.reviews),
        )
    )
    return db.scalars(stmt).first()
