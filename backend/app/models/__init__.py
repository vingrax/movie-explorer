"""ORM models.

Importing every model here ensures they are all registered on the shared
``Base.metadata`` before ``create_all`` runs and before SQLAlchemy resolves the
string-based relationship references.
"""

from app.models.actor import Actor
from app.models.associations import movie_actor, movie_genre
from app.models.director import Director
from app.models.genre import Genre
from app.models.movie import Movie
from app.models.review import Review

__all__ = [
    "Actor",
    "Director",
    "Genre",
    "Movie",
    "Review",
    "movie_actor",
    "movie_genre",
]
