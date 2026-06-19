"""Application configuration loaded from environment variables.

Settings are read from environment variables (and an optional ``.env`` file).
The database defaults to a local SQLite file so the API runs with zero setup;
Docker Compose overrides ``DATABASE_URL`` to point at the PostgreSQL service.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "Movie Explorer API"
    app_version: str = "1.0.0"

    # SQLAlchemy database URL. SQLite by default; PostgreSQL in Docker.
    database_url: str = "sqlite:///./movie_explorer.db"

    # Comma-separated list of origins allowed by CORS (the frontend dev server
    # and the Dockerised frontend).
    cors_origins: str = "http://localhost:5173,http://localhost:3000"

    @property
    def cors_origins_list(self) -> list[str]:
        """Return the configured CORS origins as a clean list."""
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
