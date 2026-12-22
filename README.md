# Rentigo — Frontend

Next.js client for the Rentigo REST API (Symfony backend).

## Tech stack

| Layer | Library |
|-------|---------|
| Framework | Next.js 16, App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Server state | TanStack Query v5 |
| Forms | React Hook Form v7 |
| Linting / formatting | ESLint + Prettier |

## Getting started

```bash
# 1. Install dependencies (requires Node >= 20)
npm install

# 2. Configure environment
cp .env.example .env.local
# Edit .env.local and set NEXT_PUBLIC_API_URL to your Symfony API address

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/login`.

## Available scripts

```bash
npm run dev      # development server (Turbopack)
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint check
```

## Architecture

### Directory structure

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout — mounts <Providers>
│   ├── page.tsx                # Redirects to /dashboard
│   ├── providers.tsx           # QueryClientProvider + AuthProvider
│   ├── login/page.tsx          # Public — login form
│   ├── register/page.tsx       # Public — registration form
│   └── (protected)/            # Route Group: requires auth token
│       ├── layout.tsx          # Shared layout with Header
│       └── dashboard/page.tsx  # Main dashboard
├── components/
│   ├── ui/                     # Generic UI primitives (Card, ErrorMessage, LoadingSpinner)
│   ├── auth/                   # LoginForm, RegisterForm
│   └── layout/                 # Header with user info + logout
├── lib/
│   ├── api/
│   │   ├── client.ts           # apiFetch<T> wrapper + ApiError class
│   │   └── auth.ts             # authApi — login, register, me
│   └── auth/
│       ├── token.ts            # Token persistence (localStorage + cookie)
│       └── context.tsx         # AuthContext + useAuth hook
├── types/
│   ├── api.ts                  # Generic types: ApiErrorResponse, PaginatedResponse<T>
│   └── auth.ts                 # User, LoginRequest/Response, RegisterRequest/Response
└── proxy.ts                    # Next.js 16 Proxy (route protection)
```

### Authentication flow

```
User visits /  →  proxy.ts reads auth_token cookie
                    │
            ┌───────┴────────┐
          no token         has token
            │                 │
        redirect /login   redirect /dashboard
            │
      LoginForm submits
            │
      POST /api/login  →  { token }
            │
      tokenStorage.set(token)   ← saves to localStorage + cookie
            │
      GET /api/me  →  { id, name, email, … }
            │
      AuthContext.setAuth(user, token)
            │
      router.push('/dashboard')
```

### API client

All requests go through `apiFetch<T>` (`src/lib/api/client.ts`):

- Prepends `NEXT_PUBLIC_API_URL`
- Reads token from `tokenStorage` and attaches `Authorization: Bearer <token>`
- Throws `ApiError(status, message)` for non-2xx responses

Adding a new resource:

```ts
// src/lib/api/reservations.ts
import { apiFetch } from './client'
import type { Reservation } from '@/types/reservation'

export const reservationsApi = {
  list: () => apiFetch<Reservation[]>('/api/reservations'),
  get: (id: number) => apiFetch<Reservation>(`/api/reservations/${id}`),
}
```

### Error handling

`ApiError` carries an HTTP status code so components can handle specific scenarios:

```ts
catch (error) {
  if (error instanceof ApiError && error.status === 401) {
    // handle unauthorized
  }
}
```

The `<ErrorMessage>` component renders a consistent red alert box anywhere in the UI.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes | Base URL of the Symfony API, e.g. `http://localhost:8000` |

## Deploying to Render

The repo includes a [`render.yaml`](render.yaml) Blueprint that runs the app as a Node web service (`npm ci && npm run build`, then `npm run start`).

1. Push the repo to GitHub/GitLab.
2. In Render: **New → Blueprint**, then select the repository.
3. Set `NEXT_PUBLIC_API_URL` to the public URL of the Symfony API (no trailing slash, e.g. `https://api.example.com`).

Notes:

- `NEXT_PUBLIC_API_URL` is inlined into the client bundle at **build time**. If you change it, trigger a new deploy; restarting the service is not enough.
- Node version comes from `.node-version` (22).
- The API has to allow CORS requests from the Render domain (e.g. `https://rentigo-front.onrender.com`).
