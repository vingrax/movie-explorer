"""Database initialisation: create tables and seed data.

For this project we create the schema directly with ``create_all`` rather than
running migrations, which keeps the clone-and-run experience friction-free. A
migration tool (e.g. Alembic) would be the next step for a long-lived schema.
"""

import app.models  # noqa: F401  -- ensure all models are registered on Base
from app.db.base import Base
from app.db.session import SessionLocal, engine
from app.seed.seed import seed_database


def init_db() -> None:
    """Create all tables (if missing) and seed the database (if empty)."""
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_database(db)
