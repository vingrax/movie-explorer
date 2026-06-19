import type { ReactNode } from 'react'

/** Small rounded pill used for genres and other tags. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-300">
      {children}
    </span>
  )
}
