'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth/context'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

const ICONS = {
  dashboard: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  equipment: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
    </svg>
  ),
  users: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  employees: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
}

const ALL_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: ICONS.dashboard },
  { label: 'Equipment', href: '/equipment', icon: ICONS.equipment },
  { label: 'Users', href: '/users', icon: ICONS.users },
  { label: 'Employees', href: '/employees', icon: ICONS.employees },
]

const ROLE_ITEMS: Record<string, string[]> = {
  ROLE_USER: ['Dashboard', 'Equipment'],
  ROLE_EMPLOYEE: ['Dashboard', 'Equipment', 'Users'],
  ROLE_MANAGER: ['Dashboard', 'Equipment', 'Users', 'Employees'],
  ROLE_ADMIN: ['Dashboard', 'Equipment', 'Users', 'Employees'],
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useAuth()
  const pathname = usePathname()

  const allowedLabels = user ? (ROLE_ITEMS[user.role] ?? ROLE_ITEMS['ROLE_USER']) : []
  const items = ALL_ITEMS.filter((item) => allowedLabels.includes(item.label))

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={[
          'absolute inset-0 z-30 bg-black/60 transition-opacity md:hidden',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="app-sidebar"
        className={[
          'absolute inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col border-r border-white/10 bg-[#0f1117] transition-transform duration-200',
          'md:static md:translate-x-0 md:bg-white/5',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <nav className="flex-1 px-3 py-6">
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={[
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'text-white/60 hover:bg-white/5 hover:text-white',
                    ].join(' ')}
                  >
                    <span className={isActive ? 'text-blue-400' : 'text-white/40'}>{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}
