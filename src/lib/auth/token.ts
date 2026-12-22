const TOKEN_KEY = 'auth_token'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

/**
 * Stores the auth token in both localStorage and a plain cookie.
 *
 * localStorage — used by `apiFetch` to attach the Authorization header.
 * cookie       — read by Next.js middleware (server-side) for route protection.
 *
 * Note: the cookie is NOT httpOnly so that client JS can clear it on logout.
 * For production, consider proxying auth calls through a Next.js Route Handler
 * and setting an httpOnly cookie there instead.
 */
export const tokenStorage = {
  get(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(TOKEN_KEY)
  },

  set(token: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(TOKEN_KEY, token)
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${TOKEN_KEY}=${token}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Strict${secure}`
  },

  remove(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(TOKEN_KEY)
    document.cookie = `${TOKEN_KEY}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
  },
}
