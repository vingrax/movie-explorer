import { Link, useParams } from 'react-router-dom'
import type { MovieSummary } from '../api/types'
import { Chip } from '../components/Chip'
import { FavoriteButton } from '../components/FavoriteButton'
import { PersonLink } from '../components/PersonLink'
import { Poster } from '../components/Poster'
import { RatingBadge } from '../components/RatingBadge'
import { ErrorState, Loading } from '../components/states'
import { useMovie } from '../hooks/queries'
import { formatRating, formatRuntime } from '../lib/format'
import { getErrorMessage, isNotFound } from '../lib/errors'
import { NotFoundPage } from './NotFoundPage'

export function MovieDetailPage() {
  const { id } = useParams()
  const { data: movie, isLoading, isError, error, refetch } = useMovie(Number(id))

  if (isLoading) return <Loading label="Loading movie…" />
  if (isError) {
    return isNotFound(error) ? (
      <NotFoundPage title="Movie not found" message="This movie doesn't exist or was removed." />
    ) : (
      <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    )
  }
  if (!movie) return null

  // Store only the summary fields when favoriting from the detail page.
  const summary: MovieSummary = {
    id: movie.id,
    title: movie.title,
    release_year: movie.release_year,
    rating: movie.rating,
    poster_url: movie.poster_url,
    genres: movie.genres,
    director: movie.director,
  }

  return (
    <article>
      <Link to="/" className="text-sm text-slate-400 transition hover:text-white">
        ← Back to movies
      </Link>

      <div className="mt-4 grid gap-6 md:grid-cols-[220px_1fr]">
        <Poster
          title={movie.title}
          url={movie.poster_url}
          className="aspect-[2/3] w-full rounded-xl"
        />

        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">{movie.title}</h1>
              <p className="mt-1 text-slate-400">
                {movie.release_year}
                {movie.runtime ? ` · ${formatRuntime(movie.runtime)}` : ''}
              </p>
            </div>
            <FavoriteButton movie={summary} />
          </div>

          <div className="mt-3 flex items-center gap-3">
            <RatingBadge rating={movie.rating} />
            <span className="text-sm text-slate-400">
              {movie.vote_count.toLocaleString()} votes
            </span>
          </div>

          {movie.genres.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {movie.genres.map((genre) => (
                <Chip key={genre.id}>{genre.name}</Chip>
              ))}
            </div>
          )}

          {movie.director && (
            <div className="mt-5">
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Director
              </h2>
              <div className="flex">
                <PersonLink person={movie.director} kind="directors" />
              </div>
            </div>
          )}

          {movie.synopsis && <p className="mt-5 max-w-2xl text-slate-300">{movie.synopsis}</p>}
        </div>
      </div>

      {movie.actors.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-lg font-semibold text-white">Cast</h2>
          <div className="flex flex-wrap gap-2">
            {movie.actors.map((actor) => (
              <PersonLink key={actor.id} person={actor} kind="actors" />
            ))}
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold text-white">
          Reviews <span className="text-sm font-normal text-slate-500">(sample data)</span>
        </h2>
        {movie.reviews.length > 0 ? (
          <ul className="space-y-3">
            {movie.reviews.map((review) => (
              <li
                key={review.id}
                className="rounded-lg border border-slate-800 bg-slate-900 p-4"
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-medium text-slate-200">{review.author}</span>
                  <span className="rounded bg-amber-400/90 px-1.5 py-0.5 text-xs font-bold text-slate-900">
                    {formatRating(review.score)}
                  </span>
                </div>
                <p className="text-sm text-slate-400">{review.comment}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">No reviews yet.</p>
        )}
      </section>
    </article>
  )
}
