"""Movie model and its relationships.

A movie has a single director (many-to-one), many genres and many actors
(many-to-many), and many reviews (one-to-many).
"""

from __future__ import annotations

from typing import TYPE_CHECKING

from sqlalchemy import Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.associations import movie_actor, movie_genre

if TYPE_CHECKING:
    from app.models.actor import Actor
    from app.models.director import Director
    from app.models.genre import Genre
    from app.models.review import Review


class Movie(Base):
    __tablename__ = "movies"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200), index=True)
    release_year: Mapped[int] = mapped_column(Integer, index=True)
    synopsis: Mapped[str | None] = mapped_column(Text, default=None)
    runtime: Mapped[int | None] = mapped_column(default=None)
    rating: Mapped[float] = mapped_column(Float, default=0.0)
    vote_count: Mapped[int] = mapped_column(Integer, default=0)
    poster_url: Mapped[str | None] = mapped_column(String(500), default=None)

    director_id: Mapped[int | None] = mapped_column(
        ForeignKey("directors.id", ondelete="SET NULL"), default=None, index=True
    )
    director: Mapped[Director | None] = relationship(back_populates="movies")

    genres: Mapped[list[Genre]] = relationship(
        secondary=movie_genre, back_populates="movies"
    )
    actors: Mapped[list[Actor]] = relationship(
        secondary=movie_actor, back_populates="movies"
    )
    reviews: Mapped[list[Review]] = relationship(
        back_populates="movie", cascade="all, delete-orphan"
    )
