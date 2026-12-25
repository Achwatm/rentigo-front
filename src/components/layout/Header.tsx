'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/lib/auth/context'

interface HeaderProps {
  isMenuOpen: boolean
  onMenuToggle: () => void
}

export default function Header({ isMenuOpen, onMenuToggle }: HeaderProps) {
  const router = useRouter()
  const { user, clearAuth } = useAuth()
  const queryClient = useQueryClient()

  const handleLogout = () => {
    clearAuth()
    queryClient.clear()
    router.push('/login')
  }

  return (
    <header className="border-b border-white/10 bg-white/5 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20 md:hidden"
            aria-label={isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={isMenuOpen}
            aria-controls="app-sidebar"
          >
            {isMenuOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
          <Link
            href="/dashboard"
            className="text-xl font-bold text-white transition-colors hover:text-blue-400"
          >
            Rentigo
          </Link>
        </div>
        <div className="flex items-center gap-4">
          {user && <span className="hidden text-sm text-white/40 sm:inline">{user.email}</span>}
          <button
            onClick={handleLogout}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}
