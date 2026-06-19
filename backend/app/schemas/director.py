"""Director detail schema, including the movies they directed."""

from pydantic import BaseModel, ConfigDict

from app.schemas.movie import MovieSummary


class DirectorDetail(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    bio: str | None = None
    birth_year: int | None = None
    photo_url: str | None = None
    movies: list[MovieSummary] = []
