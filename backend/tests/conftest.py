"""Pytest fixtures.

Tests run against an isolated in-memory SQLite database (seeded once per
session) instead of the real PostgreSQL/SQLite database, so the suite is fast,
hermetic, and needs no external services. The ``get_db`` dependency is
overridden to use this test database; the app's startup seeding (lifespan) is
intentionally not triggered because we never use the TestClient as a context
manager.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

import app.models  # noqa: F401  -- register models on Base
from app.db.base import Base
from app.db.session import get_db
from app.main import app
from app.seed.seed import seed_database


@pytest.fixture(scope="session")
def engine():
    """A single shared in-memory SQLite engine, with the schema seeded once."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    session_local = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    with session_local() as db:
        seed_database(db)
    return engine


@pytest.fixture()
def client(engine):
    """A TestClient whose requests use the in-memory test database."""
    session_local = sessionmaker(bind=engine, autoflush=False, autocommit=False)

    def override_get_db():
        db = session_local()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    test_client = TestClient(app)
    yield test_client
    app.dependency_overrides.clear()
