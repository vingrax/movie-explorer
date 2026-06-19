import { useActorOptions, useDirectorOptions, useGenres } from '../hooks/queries'

export interface FilterValues {
  search: string
  genre: string
  director: string
  actor: string
  year: string
  sort: string
}

interface FilterBarProps {
  values: FilterValues
  onChange: (field: keyof FilterValues, value: string) => void
  onClear: () => void
}

const SORT_OPTIONS = [
  { value: 'title', label: 'Title (A–Z)' },
  { value: '-rating', label: 'Rating (high to low)' },
  { value: '-year', label: 'Year (newest)' },
  { value: 'year', label: 'Year (oldest)' },
]

const FIELD_CLASS =
  'rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 focus:border-indigo-500 focus:outline-none'

/**
 * Presentational filter controls. The options for genre/director/actor are
 * loaded from the backend; the parent owns the current values and decides how
 * changes are applied (filtering itself always happens server-side).
 */
export function FilterBar({ values, onChange, onClear }: FilterBarProps) {
  const genres = useGenres()
  const directors = useDirectorOptions()
  const actors = useActorOptions()

  const hasActiveFilters = Boolean(
    values.search ||
      values.genre ||
      values.director ||
      values.actor ||
      values.year ||
      (values.sort && values.sort !== 'title'),
  )

  return (
    <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <input
          type="search"
          value={values.search}
          onChange={(event) => onChange('search', event.target.value)}
          placeholder="Search by title…"
          aria-label="Search movies by title"
          className={FIELD_CLASS}
        />

        <select
          aria-label="Filter by genre"
          value={values.genre}
          onChange={(event) => onChange('genre', event.target.value)}
          className={FIELD_CLASS}
        >
          <option value="">All genres</option>
          {genres.data?.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by director"
          value={values.director}
          onChange={(event) => onChange('director', event.target.value)}
          className={FIELD_CLASS}
        >
          <option value="">All directors</option>
          {directors.data?.items.map((director) => (
            <option key={director.id} value={director.id}>
              {director.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by actor"
          value={values.actor}
          onChange={(event) => onChange('actor', event.target.value)}
          className={FIELD_CLASS}
        >
          <option value="">All actors</option>
          {actors.data?.items.map((actor) => (
            <option key={actor.id} value={actor.id}>
              {actor.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          inputMode="numeric"
          value={values.year}
          onChange={(event) => onChange('year', event.target.value)}
          placeholder="Release year (e.g. 2010)"
          aria-label="Filter by release year"
          min={1900}
          max={2100}
          className={FIELD_CLASS}
        />

        <select
          aria-label="Sort movies"
          value={values.sort}
          onChange={(event) => onChange('sort', event.target.value)}
          className={FIELD_CLASS}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={onClear}
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
