"""Pydantic request/response schemas."""

from app.schemas.actor import ActorDetail
from app.schemas.brief import ActorBrief, DirectorBrief
from app.schemas.common import Page
from app.schemas.director import DirectorDetail
from app.schemas.genre import GenreOut
from app.schemas.movie import MovieDetail, MovieSummary
from app.schemas.review import ReviewOut

__all__ = [
    "ActorBrief",
    "ActorDetail",
    "DirectorBrief",
    "DirectorDetail",
    "GenreOut",
    "MovieDetail",
    "MovieSummary",
    "Page",
    "ReviewOut",
]
