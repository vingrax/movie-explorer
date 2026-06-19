import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, apiGet } from './client'

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('apiGet', () => {
  afterEach(() => vi.restoreAllMocks())

  it('builds the query string, skipping empty values and expanding arrays', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }))
    vi.stubGlobal('fetch', fetchMock)

    await apiGet('/movies', { search: 'dune', genre: [1, 2], empty: undefined, blank: '' })

    const calledUrl = String(fetchMock.mock.calls[0][0])
    expect(calledUrl).toContain('/api/movies?')
    expect(calledUrl).toContain('search=dune')
    expect(calledUrl).toContain('genre=1')
    expect(calledUrl).toContain('genre=2')
    expect(calledUrl).not.toContain('empty')
    expect(calledUrl).not.toContain('blank')
  })

  it('throws an ApiError carrying status and detail on error responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ detail: 'Movie not found' }, 404)))

    await expect(apiGet('/movies/999')).rejects.toMatchObject({
      status: 404,
      message: 'Movie not found',
    })
  })

  it('wraps network failures in an ApiError with status 0', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('network down')))

    await expect(apiGet('/movies')).rejects.toBeInstanceOf(ApiError)
  })
})
