"""Shared schema helpers."""

from typing import Generic, TypeVar

from pydantic import BaseModel

T = TypeVar("T")


class Page(BaseModel, Generic[T]):
    """A paginated list response.

    ``total`` is the number of items matching the query across all pages, so
    the frontend can render pagination controls.
    """

    items: list[T]
    total: int
    page: int
    page_size: int
