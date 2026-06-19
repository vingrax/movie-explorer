import { Link } from 'react-router-dom'

/** Friendly not-found view, reused for unknown routes and missing records. */
export function NotFoundPage({
  title = 'Page not found',
  message,
}: {
  title?: string
  message?: string
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-5xl" aria-hidden="true">
        🎬
      </p>
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      {message && <p className="text-slate-400">{message}</p>}
      <Link
        to="/"
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
      >
        Browse movies
      </Link>
    </div>
  )
}
