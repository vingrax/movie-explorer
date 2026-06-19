import { formatRating } from '../lib/format'

/** Amber star badge showing a movie's average rating out of 10. */
export function RatingBadge({ rating }: { rating: number }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md bg-amber-400/95 px-1.5 py-0.5 text-xs font-bold text-slate-900"
      aria-label={`Rating ${formatRating(rating)} out of 10`}
    >
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3" aria-hidden="true">
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15.9 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
      </svg>
      {formatRating(rating)}
    </span>
  )
}
