import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../context/favoritesStore'

export function Navbar() {
  const { favorites } = useFavorites()

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition ${
      isActive ? 'bg-slate-800 text-white' : 'text-slate-300 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <span aria-hidden="true">🎬</span>
          Movie Explorer
        </Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Movies
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorites
            {favorites.length > 0 && (
              <span className="ml-1.5 rounded-full bg-indigo-600 px-1.5 py-0.5 text-xs text-white">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
