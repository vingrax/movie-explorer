# syntax=docker/dockerfile:1

# --- Stage 1: lint + tests (gate the image; build fails if either fails) ---
FROM python:3.12-slim AS test
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
COPY requirements.txt requirements-dev.txt ./
RUN pip install --no-cache-dir -r requirements-dev.txt
COPY . .
# Ruff (lint) and pytest (unit tests, on in-memory SQLite) run during the build.
RUN ruff check . && pytest && touch /app/.checks-passed

# --- Stage 2: lean runtime image ---
FROM python:3.12-slim AS runtime
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Copying the marker forces the test stage to build, so the gate always runs.
COPY --from=test /app/.checks-passed /app/.checks-passed
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
