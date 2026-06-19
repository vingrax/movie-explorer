# Movie Explorer

A full-stack web application for exploring movies, actors, directors, and genres. Browse a catalogue of films, filter and search them, drill into a movie's cast and reviews, and view filmographies for any actor or director. Includes a "favorites" list backed by the browser's local storage.

- **Backend:** Python · FastAPI · SQLAlchemy 2 · PostgreSQL (SQLite for local/dev & tests) · auto-generated Swagger/OpenAPI docs
- **Frontend:** React · TypeScript · Vite · Tailwind CSS · TanStack Query · React Router
- **Tooling:** Docker Compose · Ruff + pytest (backend) · ESLint + Vitest (frontend) · GitHub Actions CI

> All filtering and searching is performed **server-side**. The frontend only sends query parameters to the API.

---

## Features

- Browse movies with title, release year, genres, director, and rating.
- Filter movies by **genre, actor, director, and release year**, plus title search and sorting — all on the backend.
- Filter actors by the **movies** or **genres** they have worked in.
- Movie detail page with synopsis, cast, director, genres, rating, and reviews.
- Actor and director profile pages listing their filmography.
- Favorites / watch-later list persisted in `localStorage` (no account needed).
- Responsive, accessible UI with consistent loading / error / empty states.
- Interactive API documentation (Swagger UI).

---

## Quick start with Docker (recommended)

The only prerequisite is Docker (with Compose). From the project root:

```bash
docker compose up --build
```

This starts three containers — PostgreSQL, the API, and the web app — and seeds the database automatically on first run.

| Service        | URL                              |
| -------------- | -------------------------------- |
| Web app        | http://localhost:3000            |
| API base       | http://localhost:8000/api        |
| Swagger UI     | http://localhost:8000/docs       |
| OpenAPI schema | http://localhost:8000/openapi.json |

Stop with `Ctrl+C`; remove containers and the database volume with `docker compose down -v`.

---

## Local development (without Docker)

You can run each part directly. By default the backend uses a local SQLite file, so **no database server is required** for development.

### Backend (Python 3.11+)

```bash
cd backend
python -m venv .venv
# Windows:        .venv\Scripts\activate
# macOS / Linux:  source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload
```

The API runs at http://localhost:8000 (docs at `/docs`). Tables are created and seed data loaded automatically on startup.

### Frontend (Node 20+)

```bash
cd frontend
npm install
npm run dev
```

The app runs at http://localhost:5173 and proxies `/api` requests to the backend at `http://localhost:8000`.

---

## API overview

| Method & path             | Description                          | Key query parameters |
| ------------------------- | ------------------------------------ | -------------------- |
| `GET /api/movies`         | List & filter movies (paginated)     | `genre`, `director`, `actor`, `year`, `search`, `sort`, `page`, `page_size` |
| `GET /api/movies/{id}`    | Movie detail (cast, director, genres, reviews) | — |
| `GET /api/actors`         | List & filter actors (paginated)     | `movie`, `genre`, `search`, `page`, `page_size` |
| `GET /api/actors/{id}`    | Actor profile + filmography          | — |
| `GET /api/directors`      | List & search directors (paginated)  | `search`, `page`, `page_size` |
| `GET /api/directors/{id}` | Director profile + movies directed   | — |
| `GET /api/genres`         | List all genres                      | — |
| `GET /api/health`         | Liveness probe                       | — |

List endpoints return `{ "items": [...], "total": N, "page": P, "page_size": S }`.

**Filtering examples**

```text
GET /api/movies?genre=13                 # all Sci-Fi movies
GET /api/movies?director=1               # movies by a director
GET /api/movies?actor=5                  # movies featuring an actor
GET /api/movies?year=2010                # movies released in 2010
GET /api/movies?search=godfather         # title search (case-insensitive)
GET /api/movies?sort=-rating&page=1&page_size=10   # highest rated first
GET /api/actors?movie=1                  # cast of a movie
GET /api/actors?genre=13                 # actors who worked in Sci-Fi
```

`sort` accepts `title`, `year`, or `rating`; prefix with `-` for descending (e.g. `-rating`). The `genre` filter on `/api/movies` may be repeated to match any of several genres (e.g. `?genre=1&genre=2`).

---

## Testing & linting

Linting and tests are run automatically inside the Docker builds and in CI, and can be run manually:

**Backend**

```bash
cd backend
ruff check .   # lint
pytest         # unit/integration tests (in-memory SQLite)
```

**Frontend**

```bash
cd frontend
npm run lint   # ESLint
npm test       # Vitest + React Testing Library
npm run build  # type-check + production build
```

Both Docker images fail to build if linting or tests fail, and the GitHub Actions workflow (`.github/workflows/ci.yml`) runs the same checks on every push and pull request.

---

## Edge cases handled

| Scenario | Behaviour |
| -------- | --------- |
| No movies match the filters | API returns `items: []` with the correct `total`; UI shows a friendly "No movies found" empty state. |
| Invalid filter value (e.g. `year=abc`) | API responds `422 Unprocessable Entity` with a detail message; the UI surfaces it without crashing. |
| Unknown resource id (e.g. `/api/movies/999999`) | API responds `404 Not Found`; the UI shows a "not found" view. |
| Backend unreachable / network error | The UI shows an error state with a **Try again** button. |
| Page number beyond the result range | API returns `items: []` with the real `total`; pagination controls disable appropriately. |

---

## Project structure

```
movie-explorer/
├── docker-compose.yml          # db + backend + frontend
├── .github/workflows/ci.yml    # lint + test both apps
├── backend/
│   ├── app/
│   │   ├── api/routes/          # FastAPI routers (thin handlers)
│   │   ├── core/                # settings
│   │   ├── db/                  # engine, session, init/seed wiring
│   │   ├── models/              # SQLAlchemy models + associations
│   │   ├── schemas/             # Pydantic request/response models
│   │   ├── services/            # query + filtering logic
│   │   ├── seed/                # curated dataset + loader
│   │   └── main.py              # app factory, CORS, startup seeding
│   ├── tests/                   # pytest suite
│   └── Dockerfile
└── frontend/
    ├── src/
    │   ├── api/                 # typed fetch client + endpoints
    │   ├── components/          # reusable UI components
    │   ├── context/             # favorites store (localStorage)
    │   ├── hooks/               # data + filter hooks
    │   ├── lib/                 # small utilities
    │   └── pages/               # routed pages
    ├── nginx.conf               # static serving + API proxy
    └── Dockerfile
```

---

## Data & configuration

- The catalogue is seeded from a curated dataset (`backend/app/seed/seed_data.json`) of well-known films, with directors and actors reused across movies so the relationships and filters are meaningful.
- **Ratings and reviews are mock data.** Each movie has an average rating from the dataset, and a few sample reviews are generated for each movie for display purposes.
- Configuration is via environment variables (see `backend/.env.example` and `frontend/.env.example`). The key one is `DATABASE_URL`; when unset, the backend uses a local SQLite file.
