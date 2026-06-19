import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { MovieSummary } from '../api/types'
import {
  FAVORITES_STORAGE_KEY,
  FavoritesContext,
  readStoredFavorites,
  type FavoritesContextValue,
} from './favoritesStore'

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<MovieSummary[]>(readStoredFavorites)

  // Persist on every change so favorites survive reloads.
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // Storage might be unavailable (private mode / quota); ignore.
    }
  }, [favorites])

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite: (id) => favorites.some((m) => m.id === id),
      toggle: (movie) =>
        setFavorites((current) =>
          current.some((m) => m.id === movie.id)
            ? current.filter((m) => m.id !== movie.id)
            : [...current, movie],
        ),
      remove: (id) => setFavorites((current) => current.filter((m) => m.id !== id)),
    }),
    [favorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
