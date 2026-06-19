"""Genre endpoints."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas import GenreOut
from app.services import genres as genres_service

router = APIRouter(prefix="/genres", tags=["Genres"])


@router.get("", response_model=list[GenreOut], summary="List all genres")
def list_genres(db: Session = Depends(get_db)) -> list[GenreOut]:
    return genres_service.list_genres(db)
