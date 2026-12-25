'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { usersApi } from '@/lib/api/users'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Pagination from '@/components/ui/Pagination'

export default function UsersPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, error } = useQuery({
    queryKey: ['users', page],
    queryFn: () => usersApi.getUsers(page),
  })

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Users</h1>
      <p className="mt-1 text-sm text-white/40">Manage system users.</p>

      <div className="mt-8">
        {isLoading && (
          <div className="flex items-center gap-2 text-white/50">
            <LoadingSpinner size="sm" />
            <span className="text-sm">Loading…</span>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            Failed to load users.
          </div>
        )}

        {data && (
          <>
            {/* Mobile: card list */}
            <ul className="divide-y divide-white/5 overflow-hidden rounded-xl border border-white/10 sm:hidden">
              {data.items.map((user) => (
                <li key={user.id} className="px-4 py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate font-medium text-white">{user.name}</p>
                    <span className="shrink-0 text-xs text-white/30">#{user.id}</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-white/60">{user.email}</p>
                </li>
              ))}
            </ul>

            {/* Desktop: table */}
            <div className="hidden overflow-hidden rounded-xl border border-white/10 sm:block">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="px-4 py-3 text-left font-medium text-white/50">ID</th>
                    <th className="px-4 py-3 text-left font-medium text-white/50">Name</th>
                    <th className="px-4 py-3 text-left font-medium text-white/50">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((user, i) => (
                    <tr
                      key={user.id}
                      className={[
                        'border-b border-white/5 transition-colors hover:bg-white/5',
                        i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]',
                      ].join(' ')}
                    >
                      <td className="px-4 py-3 text-white/40">{user.id}</td>
                      <td className="px-4 py-3 text-white">{user.name}</td>
                      <td className="px-4 py-3 text-white/70">{user.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              page={data.page}
              total={data.total}
              limit={data.limit}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  )
}
