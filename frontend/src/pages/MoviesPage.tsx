import { useEffect, useState } from 'react'
import type { FilterValues } from '../components/FilterBar'
import { FilterBar } from '../components/FilterBar'
import { MovieGrid } from '../components/MovieGrid'
import { Pagination } from '../components/Pagination'
import { EmptyState, ErrorState, Loading } from '../components/states'
import { useMovies } from '../hooks/queries'
import { useDebounce } from '../hooks/useDebounce'
import { PAGE_SIZE, useMovieFilters } from '../hooks/useMovieFilters'
import { getErrorMessage } from '../lib/errors'

export function MoviesPage() {
  const { state, setFilters, clear, toQuery } = useMovieFilters()

  // Free-text fields are typed locally and debounced before hitting the URL,
  // so we don't fire a request on every keystroke.
  const [searchDraft, setSearchDraft] = useState(state.search)
  const [yearDraft, setYearDraft] = useState(state.year)
  const debouncedSearch = useDebounce(searchDraft, 350)
  const debouncedYear = useDebounce(yearDraft, 350)

  useEffect(() => {
    if (debouncedSearch !== state.search) setFilters({ search: debouncedSearch })
  }, [debouncedSearch, state.search, setFilters])

  useEffect(() => {
    if (debouncedYear !== state.year) setFilters({ year: debouncedYear })
  }, [debouncedYear, state.year, setFilters])

  const { data, isLoading, isError, error, refetch } = useMovies(toQuery())

  const values: FilterValues = {
    search: searchDraft,
    genre: state.genre,
    director: state.director,
    actor: state.actor,
    year: yearDraft,
    sort: state.sort,
  }

  const handleChange = (field: keyof FilterValues, value: string) => {
    if (field === 'search') setSearchDraft(value)
    else if (field === 'year') setYearDraft(value)
    else setFilters({ [field]: value })
  }

  const handleClear = () => {
    setSearchDraft('')
    setYearDraft('')
    clear()
  }

  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <h1 className="text-2xl font-bold text-white">Movies</h1>
        {data && (
          <p className="text-sm text-slate-400">
            {data.total} result{data.total === 1 ? '' : 's'}
          </p>
        )}
      </div>

      <FilterBar values={values} onChange={handleChange} onClear={handleClear} />

      {isLoading && <Loading label="Loading movies…" />}
      {isError && <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />}
      {data && data.items.length === 0 && (
        <EmptyState title="No movies found" hint="Try adjusting or clearing your filters." />
      )}
      {data && data.items.length > 0 && (
        <>
          <MovieGrid movies={data.items} />
          <Pagination
            page={state.page}
            pageSize={PAGE_SIZE}
            total={data.total}
            onPageChange={(page) => {
              setFilters({ page })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </section>
  )
}
