// Shared API response types, mirroring the backend Pydantic schemas.

export interface Genre {
  id: number
  name: string
}

/** Compact person reference used for a movie's director and cast links. */
export interface PersonBrief {
  id: number
  name: string
  photo_url: string | null
}

export interface MovieSummary {
  id: number
  title: string
  release_year: number
  rating: number
  poster_url: string | null
  genres: Genre[]
  director: PersonBrief | null
}

export interface Review {
  id: number
  author: string
  score: number
  comment: string
}

export interface MovieDetail extends MovieSummary {
  synopsis: string | null
  runtime: number | null
  vote_count: number
  actors: PersonBrief[]
  reviews: Review[]
}

/** Actor or director profile, including the movies they worked on. */
export interface PersonDetail {
  id: number
  name: string
  bio: string | null
  birth_year: number | null
  photo_url: string | null
  movies: MovieSummary[]
}

export interface Page<T> {
  items: T[]
  total: number
  page: number
  page_size: number
}

/** Filters accepted by the movie list endpoint (all applied server-side). */
export interface MovieFilters {
  genre?: number
  director?: number
  actor?: number
  year?: number
  search?: string
  sort?: string
  page?: number
  page_size?: number
}
