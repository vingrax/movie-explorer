"""Actor endpoints: list/filter and profile detail."""

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas import ActorBrief, ActorDetail, Page
from app.services import actors as actors_service

router = APIRouter(prefix="/actors", tags=["Actors"])


@router.get("", response_model=Page[ActorBrief], summary="List and filter actors")
def list_actors(
    movie: int | None = Query(None, description="Filter by a movie id the actor appears in."),
    genre: int | None = Query(None, description="Filter by a genre id the actor has worked in."),
    search: str | None = Query(None, description="Case-insensitive name search."),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
) -> Page[ActorBrief]:
    items, total = actors_service.list_actors(
        db,
        movie_id=movie,
        genre_id=genre,
        search=search,
        page=page,
        page_size=page_size,
    )
    return Page[ActorBrief](items=items, total=total, page=page, page_size=page_size)


@router.get("/{actor_id}", response_model=ActorDetail, summary="Get an actor profile by id")
def get_actor(actor_id: int, db: Session = Depends(get_db)) -> ActorDetail:
    actor = actors_service.get_actor(db, actor_id)
    if actor is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Actor not found")
    return actor
