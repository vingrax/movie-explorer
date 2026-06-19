/** Format a runtime in minutes as e.g. "2h 28m". Returns "" when unknown. */
export function formatRuntime(minutes: number | null): string {
  if (!minutes || minutes <= 0) return ''
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
}

/** Format a rating to one decimal place, e.g. 8 -> "8.0". */
export function formatRating(rating: number): string {
  return rating.toFixed(1)
}
