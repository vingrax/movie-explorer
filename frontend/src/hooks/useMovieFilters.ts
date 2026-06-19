// Movie filters live in the URL query string, so a filtered view is shareable
// and survives reloads. This hook reads them and provides a stable setter that
// merges changes and resets pagination when a filter changes.

import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { MovieFilters } from '../api/types'

export const DEFAULT_SORT = 'title'
export const PAGE_SIZE = 15

export interface MovieFilterState {
  search: string
  genre: string
  director: string
  actor: string
  year: string
  sort: string
  page: number
}

export function useMovieFilters() {
  const [params, setParams] = useSearchParams()

  const state: MovieFilterState = {
    search: params.get('search') ?? '',
    genre: params.get('genre') ?? '',
    director: params.get('director') ?? '',
    actor: params.get('actor') ?? '',
    year: params.get('year') ?? '',
    sort: params.get('sort') ?? DEFAULT_SORT,
    page: Number(params.get('page') ?? '1') || 1,
  }

  const setFilters = useCallback(
    (patch: Partial<MovieFilterState>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          const changingFilterNotPage = !('page' in patch)
          for (const [key, value] of Object.entries(patch)) {
            const isDefault = value === '' || value === undefined || value === null
            if (isDefault || (key === 'sort' && value === DEFAULT_SORT)) {
              next.delete(key)
            } else {
              next.set(key, String(value))
            }
          }
          // Any filter change (not an explicit page change) returns to page 1.
          if (changingFilterNotPage) next.delete('page')
          return next
        },
        { replace: true },
      )
    },
    [setParams],
  )

  const clear = useCallback(() => setParams({}, { replace: true }), [setParams])

  /** Translate the URL state into the typed query object sent to the backend. */
  const toQuery = (): MovieFilters => ({
    search: state.search || undefined,
    genre: state.genre ? Number(state.genre) : undefined,
    director: state.director ? Number(state.director) : undefined,
    actor: state.actor ? Number(state.actor) : undefined,
    year: state.year ? Number(state.year) : undefined,
    sort: state.sort,
    page: state.page,
    page_size: PAGE_SIZE,
  })

  return { state, setFilters, clear, toQuery }
}
