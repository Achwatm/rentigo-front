'use client'

import { useQuery } from '@tanstack/react-query'
import { usersApi } from '@/lib/api/users'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function EmployeesPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['employees'],
    queryFn: () => usersApi.getEmployees(),
  })

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Employees</h1>
      <p className="mt-1 text-sm text-white/40">Manage employees.</p>

      <div className="mt-8">
        {isLoading && (
          <div className="flex items-center gap-2 text-white/50">
            <LoadingSpinner size="sm" />
            <span className="text-sm">Loading…</span>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            Failed to load employees.
          </div>
        )}

        {data && (
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-3 text-left font-medium text-white/50">ID</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Email</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((employee, i) => (
                  <tr
                    key={employee.id}
                    className={[
                      'border-b border-white/5 transition-colors hover:bg-white/5',
                      i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]',
                    ].join(' ')}
                  >
                    <td className="px-4 py-3 text-white/40">{employee.id}</td>
                    <td className="px-4 py-3 text-white">{employee.name}</td>
                    <td className="px-4 py-3 text-white/70">{employee.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border-t border-white/10 bg-white/5 px-4 py-3 text-xs text-white/40">
              {data.total} total · page {data.page} · {data.limit} per page
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
