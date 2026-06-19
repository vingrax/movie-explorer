import type { PersonDetail } from '../api/types'
import { MovieGrid } from './MovieGrid'
import { PersonAvatar } from './PersonAvatar'
import { EmptyState } from './states'

/** Shared layout for actor and director profile pages. */
export function ProfileView({
  person,
  roleLabel,
}: {
  person: PersonDetail
  roleLabel: 'Actor' | 'Director'
}) {
  const moviesHeading = roleLabel === 'Director' ? 'Movies directed' : 'Filmography'

  return (
    <article>
      <header className="flex items-center gap-4">
        <PersonAvatar name={person.name} size={72} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-400">
            {roleLabel}
          </p>
          <h1 className="text-2xl font-bold text-white">{person.name}</h1>
          {person.birth_year && (
            <p className="text-sm text-slate-400">Born {person.birth_year}</p>
          )}
        </div>
      </header>

      {person.bio && <p className="mt-4 max-w-2xl text-slate-300">{person.bio}</p>}

      <h2 className="mb-4 mt-8 text-lg font-semibold text-white">
        {moviesHeading} ({person.movies.length})
      </h2>
      {person.movies.length > 0 ? (
        <MovieGrid movies={person.movies} />
      ) : (
        <EmptyState title="No movies on record" />
      )}
    </article>
  )
}
