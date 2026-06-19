import type { MovieSummary } from '../api/types'
import { useFavorites } from '../context/favoritesStore'

/** Heart toggle that adds/removes a movie from the localStorage favorites. */
export function FavoriteButton({
  movie,
  className = '',
}: {
  movie: MovieSummary
  className?: string
}) {
  const { isFavorite, toggle } = useFavorites()
  const active = isFavorite(movie.id)

  return (
    <button
      type="button"
      onClick={(event) => {
        // The button can sit on top of a card link; don't navigate.
        event.preventDefault()
        event.stopPropagation()
        toggle(movie)
      }}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      title={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`grid h-9 w-9 place-items-center rounded-full bg-slate-950/70 text-white backdrop-blur transition hover:bg-slate-950/90 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${active ? 'fill-rose-500 stroke-rose-500' : 'fill-none stroke-current'}`}
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M12 21s-7.5-4.7-10-9.3C.5 8.5 2 5 5.3 5c2 0 3.4 1.2 4.7 2.8C11.3 6.2 12.7 5 14.7 5 18 5 19.5 8.5 18 11.7 15.5 16.3 12 21 12 21z" />
      </svg>
    </button>
  )
}
