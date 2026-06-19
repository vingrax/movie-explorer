"""Movie endpoints: list/filter and detail."""

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas import MovieDetail, MovieSummary, Page
from app.services import movies as movies_service

router = APIRouter(prefix="/movies", tags=["Movies"])


@router.get("", response_model=Page[MovieSummary], summary="List and filter movies")
def list_movies(
    genre: list[int] | None = Query(
        None, description="Filter by genre id. Repeat to match any of several genres."
    ),
    director: int | None = Query(None, description="Filter by director id."),
    actor: int | None = Query(None, description="Filter by actor id."),
    year: int | None = Query(None, description="Filter by exact release year."),
    search: str | None = Query(None, description="Case-insensitive title search."),
    sort: str = Query(
        "title", description="Sort by title | year | rating; prefix with '-' for descending."
    ),
    page: int = Query(1, ge=1, description="1-based page number."),
    page_size: int = Query(20, ge=1, le=100, description="Items per page (max 100)."),
    db: Session = Depends(get_db),
) -> Page[MovieSummary]:
    items, total = movies_service.list_movies(
        db,
        genre_ids=genre,
        director_id=director,
        actor_id=actor,
        year=year,
        search=search,
        sort=sort,
        page=page,
        page_size=page_size,
    )
    return Page[MovieSummary](items=items, total=total, page=page, page_size=page_size)


@router.get("/{movie_id}", response_model=MovieDetail, summary="Get a movie by id")
def get_movie(movie_id: int, db: Session = Depends(get_db)) -> MovieDetail:
    movie = movies_service.get_movie(db, movie_id)
    if movie is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Movie not found")
    return movie
