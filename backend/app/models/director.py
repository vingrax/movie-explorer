"""Director model. A director directs many movies (one-to-many)."""

from __future__ import annotations

from typing import TYPE_CHECKING

from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.movie import Movie


class Director(Base):
    __tablename__ = "directors"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120), index=True)
    bio: Mapped[str | None] = mapped_column(Text, default=None)
    birth_year: Mapped[int | None] = mapped_column(default=None)
    photo_url: Mapped[str | None] = mapped_column(String(500), default=None)

    movies: Mapped[list[Movie]] = relationship(
        back_populates="director", order_by="Movie.release_year"
    )
