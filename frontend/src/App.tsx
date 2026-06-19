import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ActorProfilePage } from './pages/ActorProfilePage'
import { DirectorProfilePage } from './pages/DirectorProfilePage'
import { FavoritesPage } from './pages/FavoritesPage'
import { MovieDetailPage } from './pages/MovieDetailPage'
import { MoviesPage } from './pages/MoviesPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MoviesPage />} />
        <Route path="/movies/:id" element={<MovieDetailPage />} />
        <Route path="/actors/:id" element={<ActorProfilePage />} />
        <Route path="/directors/:id" element={<DirectorProfilePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
