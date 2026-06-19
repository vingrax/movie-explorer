// React Query hooks. Each wraps an API call and gives components consistent
// loading/error/data states. The query key includes the inputs so filtering
// and pagination changes refetch automatically.

import { useQuery } from '@tanstack/react-query'
import { getActor, listActors } from '../api/actors'
import { getDirector, listDirectors } from '../api/directors'
import { listGenres } from '../api/genres'
import { getMovie, listMovies } from '../api/movies'
import type { MovieFilters } from '../api/types'

export function useMovies(filters: MovieFilters) {
  return useQuery({
    queryKey: ['movies', filters],
    queryFn: () => listMovies(filters),
  })
}

export function useMovie(id: number) {
  return useQuery({
    queryKey: ['movie', id],
    queryFn: () => getMovie(id),
    enabled: Number.isFinite(id),
  })
}

export function useActor(id: number) {
  return useQuery({
    queryKey: ['actor', id],
    queryFn: () => getActor(id),
    enabled: Number.isFinite(id),
  })
}

export function useDirector(id: number) {
  return useQuery({
    queryKey: ['director', id],
    queryFn: () => getDirector(id),
    enabled: Number.isFinite(id),
  })
}

export function useGenres() {
  return useQuery({ queryKey: ['genres'], queryFn: listGenres, staleTime: Infinity })
}

/** All directors, for the filter dropdown (there are few, so one page covers it). */
export function useDirectorOptions() {
  return useQuery({
    queryKey: ['director-options'],
    queryFn: () => listDirectors({ page_size: 100 }),
    staleTime: Infinity,
  })
}

/** All actors, for the filter dropdown. */
export function useActorOptions() {
  return useQuery({
    queryKey: ['actor-options'],
    queryFn: () => listActors({ page_size: 100 }),
    staleTime: Infinity,
  })
}
