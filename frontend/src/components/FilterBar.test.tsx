import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FilterValues } from './FilterBar'
import { FilterBar } from './FilterBar'

// Stub the option-loading hooks so the FilterBar can be tested in isolation
// (no network, no QueryClient required).
vi.mock('../hooks/queries', () => ({
  useGenres: () => ({
    data: [
      { id: 1, name: 'Action' },
      { id: 2, name: 'Drama' },
    ],
  }),
  useDirectorOptions: () => ({ data: { items: [{ id: 10, name: 'Nolan', photo_url: null }] } }),
  useActorOptions: () => ({ data: { items: [{ id: 20, name: 'DiCaprio', photo_url: null }] } }),
}))

const baseValues: FilterValues = {
  search: '',
  genre: '',
  director: '',
  actor: '',
  year: '',
  sort: 'title',
}

describe('FilterBar', () => {
  it('renders options loaded from the API', () => {
    render(<FilterBar values={baseValues} onChange={() => {}} onClear={() => {}} />)
    expect(screen.getByRole('option', { name: 'Action' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Nolan' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'DiCaprio' })).toBeInTheDocument()
  })

  it('reports genre selection through onChange', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<FilterBar values={baseValues} onChange={onChange} onClear={() => {}} />)

    await user.selectOptions(screen.getByLabelText('Filter by genre'), '1')
    expect(onChange).toHaveBeenCalledWith('genre', '1')
  })

  it('reports typing in the search box', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<FilterBar values={baseValues} onChange={onChange} onClear={() => {}} />)

    await user.type(screen.getByLabelText('Search movies by title'), 'a')
    expect(onChange).toHaveBeenCalledWith('search', 'a')
  })

  it('shows the clear button only when filters are active', async () => {
    const onClear = vi.fn()
    const user = userEvent.setup()
    const { rerender } = render(
      <FilterBar values={baseValues} onChange={() => {}} onClear={onClear} />,
    )
    expect(screen.queryByText('Clear filters')).not.toBeInTheDocument()

    rerender(<FilterBar values={{ ...baseValues, genre: '1' }} onChange={() => {}} onClear={onClear} />)
    await user.click(screen.getByText('Clear filters'))
    expect(onClear).toHaveBeenCalled()
  })
})
