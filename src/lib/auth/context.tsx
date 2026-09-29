'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { User } from '@/types/auth'
import { tokenStorage } from './token'
import { authApi } from '@/lib/api/auth'

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  setAuth: (user: User, token: string) => void
  clearAuth: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const token = tokenStorage.get()
    if (!token) return
    authApi.me().then(setUser).catch(() => tokenStorage.remove())
  }, [])

  const setAuth = (user: User, token: string) => {
    tokenStorage.set(token)
    setUser(user)
  }

  const clearAuth = () => {
    tokenStorage.remove()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, setAuth, clearAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
