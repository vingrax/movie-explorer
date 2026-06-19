// Reusable loading / error / empty placeholders used across pages so every
// async view handles its states consistently.

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      className="flex items-center justify-center gap-3 py-20 text-slate-400"
      role="status"
      aria-live="polite"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-indigo-400" />
      <span>{label}</span>
    </div>
  )
}

export function ErrorState({ message = 'Something went wrong.', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center" role="alert">
      <p className="text-lg text-slate-300">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          Try again
        </button>
      )}
    </div>
  )
}

export function EmptyState({
  title = 'Nothing to show',
  hint,
}: {
  title?: string
  hint?: string
}) {
  return (
    <div className="flex flex-col items-center gap-2 py-20 text-center">
      <p className="text-lg font-medium text-slate-300">{title}</p>
      {hint && <p className="text-sm text-slate-500">{hint}</p>}
    </div>
  )
}
