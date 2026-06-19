// Minimal typed fetch wrapper around the backend API.
//
// The base URL defaults to the relative path `/api`, which works both in
// development (Vite proxies it to the backend) and in production (nginx proxies
// it). It can be overridden with the VITE_API_BASE_URL env var.

const API_BASE: string = import.meta.env.VITE_API_BASE_URL ?? '/api'

export type QueryValue = string | number | boolean | undefined | null
export type QueryParams = Record<string, QueryValue | QueryValue[]>

/** Error thrown for non-2xx responses, carrying the HTTP status code. */
export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function buildQuery(params?: QueryParams): string {
  if (!params) return ''
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null && item !== '') {
          search.append(key, String(item))
        }
      }
    } else {
      search.append(key, String(value))
    }
  }
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

export async function apiGet<T>(path: string, params?: QueryParams): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}${buildQuery(params)}`, {
      headers: { Accept: 'application/json' },
    })
  } catch {
    // Network failure / backend unreachable.
    throw new ApiError(0, 'Unable to reach the server. Please try again.')
  }

  if (!response.ok) {
    let detail = response.statusText
    try {
      const body = await response.json()
      if (typeof body?.detail === 'string') detail = body.detail
    } catch {
      // Response had no JSON body; keep the status text.
    }
    throw new ApiError(response.status, detail)
  }

  return (await response.json()) as T
}
