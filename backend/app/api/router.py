"""Aggregate router that wires every resource under the ``/api`` prefix."""

from fastapi import APIRouter

from app.api.routes import actors, directors, genres, health, movies

api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(movies.router)
api_router.include_router(actors.router)
api_router.include_router(directors.router)
api_router.include_router(genres.router)
