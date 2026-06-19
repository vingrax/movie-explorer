import { Link } from 'react-router-dom'
import { MovieGrid } from '../components/MovieGrid'
import { EmptyState } from '../components/states'
import { useFavorites } from '../context/favoritesStore'

export function FavoritesPage() {
  const { favorites } = useFavorites()

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-white">Favorites</h1>

      {favorites.length > 0 ? (
        <MovieGrid movies={favorites} />
      ) : (
        <div>
          <EmptyState
            title="No favorites yet"
            hint="Tap the heart on any movie to save it here for later."
          />
          <div className="flex justify-center">
            <Link
              to="/"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              Browse movies
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}
