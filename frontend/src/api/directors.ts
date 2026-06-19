import { apiGet } from './client'
import type { Page, PersonBrief, PersonDetail } from './types'

export interface DirectorFilters {
  search?: string
  page?: number
  page_size?: number
}

export function listDirectors(filters: DirectorFilters = {}): Promise<Page<PersonBrief>> {
  return apiGet<Page<PersonBrief>>('/directors', { ...filters })
}

export function getDirector(id: number): Promise<PersonDetail> {
  return apiGet<PersonDetail>(`/directors/${id}`)
}
