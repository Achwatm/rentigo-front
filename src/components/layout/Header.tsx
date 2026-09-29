'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/lib/auth/context'

export default function Header() {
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
        <Link
          href="/dashboard"
          className="text-xl font-bold text-white transition-colors hover:text-blue-400"
        >
          Rentigo
        </Link>
        <div className="flex items-center gap-4">
          {user && <span className="text-sm text-white/40">{user.email}</span>}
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
