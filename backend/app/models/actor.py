"""Actor model. An actor appears in many movies (many-to-many)."""

from __future__ import annotations

from typing import TYPE_CHECKING

from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.associations import movie_actor

if TYPE_CHECKING:
    from app.models.movie import Movie


class Actor(Base):
    __tablename__ = "actors"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120), index=True)
    bio: Mapped[str | None] = mapped_column(Text, default=None)
    birth_year: Mapped[int | None] = mapped_column(default=None)
    photo_url: Mapped[str | None] = mapped_column(String(500), default=None)

    movies: Mapped[list[Movie]] = relationship(
        secondary=movie_actor, back_populates="actors"
    )
