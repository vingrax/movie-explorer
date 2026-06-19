import { Link } from 'react-router-dom'
import type { MovieSummary } from '../api/types'
import { Chip } from './Chip'
import { FavoriteButton } from './FavoriteButton'
import { Poster } from './Poster'
import { RatingBadge } from './RatingBadge'

export function MovieCard({ movie }: { movie: MovieSummary }) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:border-slate-700 hover:shadow-lg hover:shadow-black/30">
      <span className="absolute left-2 top-2 z-10">
        <RatingBadge rating={movie.rating} />
      </span>
      <FavoriteButton movie={movie} className="absolute right-2 top-2 z-10" />

      <Link to={`/movies/${movie.id}`} aria-label={movie.title}>
        <Poster title={movie.title} url={movie.poster_url} className="aspect-[2/3] w-full" />
      </Link>

      <div className="p-3">
        <Link to={`/movies/${movie.id}`} className="block">
          <h3 className="line-clamp-1 font-semibold text-slate-100 transition group-hover:text-indigo-300">
            {movie.title}
          </h3>
        </Link>
        <p className="mt-0.5 truncate text-sm text-slate-400">
          {movie.release_year}
          {movie.director ? ` · ${movie.director.name}` : ''}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          {movie.genres.slice(0, 3).map((genre) => (
            <Chip key={genre.id}>{genre.name}</Chip>
          ))}
        </div>
      </div>
    </article>
  )
}
