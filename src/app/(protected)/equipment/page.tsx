'use client'

import { useQuery } from '@tanstack/react-query'
import { equipmentApi } from '@/lib/api/equipment'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function EquipmentPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['equipment'],
    queryFn: () => equipmentApi.getEquipment(),
  })

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Equipment</h1>
      <p className="mt-1 text-sm text-white/40">Manage equipment inventory.</p>

      <div className="mt-8">
        {isLoading && (
          <div className="flex items-center gap-2 text-white/50">
            <LoadingSpinner size="sm" />
            <span className="text-sm">Loading…</span>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            Failed to load equipment.
          </div>
        )}

        {data && (
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-3 text-left font-medium text-white/50">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Producer</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Serial Number</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Production Date</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Categories</th>
                  <th className="px-4 py-3 text-left font-medium text-white/50">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item, i) => (
                  <tr
                    key={item.id}
                    className={[
                      'border-b border-white/5 transition-colors hover:bg-white/5',
                      i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]',
                    ].join(' ')}
                  >
                    <td className="px-4 py-3 font-medium text-white">{item.name}</td>
                    <td className="px-4 py-3 text-white/70">{item.producer}</td>
                    <td className="px-4 py-3 font-mono text-xs text-white/50">{item.serialNumber}</td>
                    <td className="px-4 py-3 text-white/70">
                      {new Date(item.productionDate).toLocaleDateString('pl-PL')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {item.categories.map((cat) => (
                          <span
                            key={cat.id}
                            className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/60"
                          >
                            {cat.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {item.active ? (
                        <span className="rounded-full border border-green-500/20 bg-green-500/10 px-2 py-0.5 text-xs text-green-400">
                          Active
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/40">
                          Inactive
                        </span>
                      )}
                    </td>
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
