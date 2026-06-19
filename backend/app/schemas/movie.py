"""Movie response schemas.

``MovieSummary`` is returned by the list endpoint (enough to render a card);
``MovieDetail`` extends it with synopsis, full cast, and reviews.
"""

from pydantic import BaseModel, ConfigDict

from app.schemas.brief import ActorBrief, DirectorBrief
from app.schemas.genre import GenreOut
from app.schemas.review import ReviewOut


class MovieSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    release_year: int
    rating: float
    poster_url: str | None = None
    genres: list[GenreOut] = []
    director: DirectorBrief | None = None


class MovieDetail(MovieSummary):
    synopsis: str | None = None
    runtime: int | None = None
    vote_count: int = 0
    actors: list[ActorBrief] = []
    reviews: list[ReviewOut] = []
