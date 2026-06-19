import { beforeEach, describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import type { MovieSummary } from '../api/types'
import { FavoritesProvider } from './FavoritesProvider'
import { FAVORITES_STORAGE_KEY, useFavorites } from './favoritesStore'

const movie: MovieSummary = {
  id: 1,
  title: 'Inception',
  release_year: 2010,
  rating: 8.8,
  poster_url: null,
  genres: [],
  director: null,
}

describe('favorites store', () => {
  beforeEach(() => localStorage.clear())

  it('toggles a movie on and off and persists to localStorage', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper: FavoritesProvider })

    expect(result.current.isFavorite(1)).toBe(false)

    act(() => result.current.toggle(movie))
    expect(result.current.isFavorite(1)).toBe(true)
    expect(result.current.favorites).toHaveLength(1)

    const stored = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? '[]')
    expect(stored[0].id).toBe(1)

    act(() => result.current.toggle(movie))
    expect(result.current.isFavorite(1)).toBe(false)
  })

  it('initializes from existing localStorage data', () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([movie]))

    const { result } = renderHook(() => useFavorites(), { wrapper: FavoritesProvider })

    expect(result.current.isFavorite(1)).toBe(true)
  })
})
