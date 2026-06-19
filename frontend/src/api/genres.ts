import { apiGet } from './client'
import type { Genre } from './types'

export function listGenres(): Promise<Genre[]> {
  return apiGet<Genre[]>('/genres')
}
