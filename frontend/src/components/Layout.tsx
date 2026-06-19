import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

/** App shell: sticky navbar plus the routed page content. */
export function Layout() {
  return (
    <div className="min-h-full">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
