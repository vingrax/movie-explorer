import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EmptyState, ErrorState, Loading } from './states'

describe('state views', () => {
  it('Loading exposes a status label', () => {
    render(<Loading label="Loading movies…" />)
    expect(screen.getByRole('status')).toHaveTextContent('Loading movies…')
  })

  it('EmptyState shows the title and hint', () => {
    render(<EmptyState title="No movies found" hint="Try again" />)
    expect(screen.getByText('No movies found')).toBeInTheDocument()
    expect(screen.getByText('Try again')).toBeInTheDocument()
  })

  it('ErrorState calls onRetry when the button is clicked', async () => {
    const onRetry = vi.fn()
    const user = userEvent.setup()
    render(<ErrorState message="Boom" onRetry={onRetry} />)

    await user.click(screen.getByRole('button', { name: /try again/i }))
    expect(onRetry).toHaveBeenCalled()
  })
})
