import { ApiError } from '../api/client'

/** Extract a user-facing message from an unknown thrown value. */
export function getErrorMessage(error: unknown, fallback = 'Something went wrong.'): string {
  if (error instanceof ApiError) return error.message || fallback
  if (error instanceof Error) return error.message || fallback
  return fallback
}

/** True when the error is a 404 from the API. */
export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}
