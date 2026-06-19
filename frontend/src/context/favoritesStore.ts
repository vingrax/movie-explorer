// Favorites are stored in localStorage (no accounts, per the brief). We keep
// the full movie summary for each favorite so the Favorites page can render
// without any extra network requests.

import { createContext, useContext } from 'react'
import type { MovieSummary } from '../api/types'

export const FAVORITES_STORAGE_KEY = 'movie-explorer:favorites'

export interface FavoritesContextValue {
  favorites: MovieSummary[]
  isFavorite: (id: number) => boolean
  toggle: (movie: MovieSummary) => void
  remove: (id: number) => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)

/** Safely read favorites from localStorage, tolerating missing/corrupt data. */
export function readStoredFavorites(): MovieSummary[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as MovieSummary[]) : []
  } catch {
    return []
  }
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return ctx
}
