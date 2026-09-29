'use client'

import Image from 'next/image'
import { useQuery } from '@tanstack/react-query'
import { equipmentApi } from '@/lib/api/equipment'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? ''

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
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.items.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-colors hover:bg-white/[0.06]"
                >
                  <div className="relative h-40 w-full bg-white/5">
                    <Image
                      src={`${API_URL}/${item.imagePath}`}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-white leading-snug">{item.name}</h3>
                      {item.active ? (
                        <span className="shrink-0 rounded-full border border-green-500/20 bg-green-500/10 px-2 py-0.5 text-xs text-green-400">
                          Active
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/40">
                          Inactive
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-white/50">{item.producer}</p>

                    <div className="mt-3 space-y-1 text-xs text-white/40">
                      <p>
                        <span className="text-white/30">S/N </span>
                        <span className="font-mono">{item.serialNumber}</span>
                      </p>
                      <p>
                        <span className="text-white/30">Prod. </span>
                        {new Date(item.productionDate).toLocaleDateString('pl-PL')}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {item.categories.map((cat) => (
                        <span
                          key={cat.id}
                          className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/60"
                        >
                          {cat.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-white/30">
              {data.total} total · page {data.page} · {data.limit} per page
            </p>
          </>
        )}
      </div>
    </div>
  )
}
