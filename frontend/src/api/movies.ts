import { apiGet } from './client'
import type { MovieDetail, MovieFilters, MovieSummary, Page } from './types'

/** List/filter movies. All filters are forwarded to the backend as-is. */
export function listMovies(filters: MovieFilters = {}): Promise<Page<MovieSummary>> {
  return apiGet<Page<MovieSummary>>('/movies', { ...filters })
}

export function getMovie(id: number): Promise<MovieDetail> {
  return apiGet<MovieDetail>(`/movies/${id}`)
}
