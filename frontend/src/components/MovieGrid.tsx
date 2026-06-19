import type { MovieSummary } from '../api/types'
import { MovieCard } from './MovieCard'

/** Responsive grid of movie cards, reused by browse, favorites, and profiles. */
export function MovieGrid({ movies }: { movies: MovieSummary[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
