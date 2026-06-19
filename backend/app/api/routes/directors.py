"""Director endpoints: list/search and profile detail."""

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas import DirectorBrief, DirectorDetail, Page
from app.services import directors as directors_service

router = APIRouter(prefix="/directors", tags=["Directors"])


@router.get("", response_model=Page[DirectorBrief], summary="List and search directors")
def list_directors(
    search: str | None = Query(None, description="Case-insensitive name search."),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
) -> Page[DirectorBrief]:
    items, total = directors_service.list_directors(
        db, search=search, page=page, page_size=page_size
    )
    return Page[DirectorBrief](items=items, total=total, page=page, page_size=page_size)


@router.get("/{director_id}", response_model=DirectorDetail, summary="Get a director profile by id")
def get_director(director_id: int, db: Session = Depends(get_db)) -> DirectorDetail:
    director = directors_service.get_director(db, director_id)
    if director is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Director not found")
    return director
