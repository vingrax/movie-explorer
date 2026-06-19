import { Link } from 'react-router-dom'
import type { PersonBrief } from '../api/types'
import { PersonAvatar } from './PersonAvatar'

/** Avatar + name linking to an actor or director profile. */
export function PersonLink({
  person,
  kind,
}: {
  person: PersonBrief
  kind: 'actors' | 'directors'
}) {
  return (
    <Link
      to={`/${kind}/${person.id}`}
      className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 transition hover:border-slate-700 hover:text-white"
    >
      <PersonAvatar name={person.name} size={36} />
      <span>{person.name}</span>
    </Link>
  )
}
