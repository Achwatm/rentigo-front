import { tokenStorage } from '@/lib/auth/token'

/**
 * Represents an HTTP error returned by the API.
 * Carries the HTTP status so callers can branch on specific codes (401, 403, 422…).
 */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? ''

/**
 * Thin wrapper around `fetch` that:
 *  - prepends NEXT_PUBLIC_API_URL to every request
 *  - attaches the Bearer token when present
 *  - throws `ApiError` for non-2xx responses
 */
export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStorage.get()

  const isFormData = options.body instanceof FormData

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json', Accept: 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new ApiError(response.status, body.message ?? response.statusText)
  }

  return response.json() as Promise<T>
}
