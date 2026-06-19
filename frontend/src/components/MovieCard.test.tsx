import { beforeEach, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { MovieSummary } from '../api/types'
import { renderWithProviders } from '../test/utils'
import { MovieCard } from './MovieCard'

const movie: MovieSummary = {
  id: 7,
  title: 'Interstellar',
  release_year: 2014,
  rating: 8.7,
  poster_url: null,
  genres: [
    { id: 1, name: 'Sci-Fi' },
    { id: 2, name: 'Drama' },
  ],
  director: { id: 3, name: 'Christopher Nolan', photo_url: null },
}

describe('MovieCard', () => {
  beforeEach(() => localStorage.clear())

  it('shows the key movie details', () => {
    renderWithProviders(<MovieCard movie={movie} />)
    expect(screen.getByRole('heading', { name: 'Interstellar' })).toBeInTheDocument()
    expect(screen.getByText(/2014/)).toBeInTheDocument()
    expect(screen.getByText(/Christopher Nolan/)).toBeInTheDocument()
    expect(screen.getByText('Sci-Fi')).toBeInTheDocument()
    expect(screen.getByText('8.7')).toBeInTheDocument()
  })

  it('links to the movie detail page', () => {
    renderWithProviders(<MovieCard movie={movie} />)
    const links = screen.getAllByRole('link')
    expect(links.some((link) => link.getAttribute('href') === '/movies/7')).toBe(true)
  })

  it('toggles favorite state when the heart is clicked', async () => {
    const user = userEvent.setup()
    renderWithProviders(<MovieCard movie={movie} />)

    const addButton = screen.getByRole('button', { name: /add to favorites/i })
    expect(addButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(addButton)

    expect(
      screen.getByRole('button', { name: /remove from favorites/i }),
    ).toHaveAttribute('aria-pressed', 'true')
  })
})
