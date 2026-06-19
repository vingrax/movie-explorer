import { apiGet } from './client'
import type { Page, PersonBrief, PersonDetail } from './types'

export interface ActorFilters {
  movie?: number
  genre?: number
  search?: string
  page?: number
  page_size?: number
}

export function listActors(filters: ActorFilters = {}): Promise<Page<PersonBrief>> {
  return apiGet<Page<PersonBrief>>('/actors', { ...filters })
}

export function getActor(id: number): Promise<PersonDetail> {
  return apiGet<PersonDetail>(`/actors/${id}`)
}
