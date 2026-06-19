"""Lightweight reference schemas.

These compact shapes are used both as nested references on a movie and as the
items in the actor/director list endpoints, avoiding circular nesting.
"""

from pydantic import BaseModel, ConfigDict


class DirectorBrief(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    photo_url: str | None = None


class ActorBrief(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    photo_url: str | None = None
