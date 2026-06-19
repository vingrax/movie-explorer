import { Link, useParams } from 'react-router-dom'
import { ProfileView } from '../components/ProfileView'
import { ErrorState, Loading } from '../components/states'
import { useDirector } from '../hooks/queries'
import { getErrorMessage, isNotFound } from '../lib/errors'
import { NotFoundPage } from './NotFoundPage'

export function DirectorProfilePage() {
  const { id } = useParams()
  const { data, isLoading, isError, error, refetch } = useDirector(Number(id))

  if (isLoading) return <Loading label="Loading profile…" />
  if (isError) {
    return isNotFound(error) ? (
      <NotFoundPage title="Director not found" message="We couldn't find that director." />
    ) : (
      <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    )
  }
  if (!data) return null

  return (
    <div>
      <Link to="/" className="text-sm text-slate-400 transition hover:text-white">
        ← Back to movies
      </Link>
      <div className="mt-4">
        <ProfileView person={data} roleLabel="Director" />
      </div>
    </div>
  )
}
