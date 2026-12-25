'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { equipmentApi } from '@/lib/api/equipment'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ConfirmModal from '@/components/ui/ConfirmModal'
import Pagination from '@/components/ui/Pagination'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? ''

export default function EquipmentPage() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const [page, setPage] = useState(1)
  const [openMenuId, setOpenMenuId] = useState<number | null>(null)
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['equipment', page],
    queryFn: () => equipmentApi.getEquipment(page),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => equipmentApi.deleteEquipment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment', page] })
      setDeleteTargetId(null)
    },
  })

  const toggleMenu = (id: number) => {
    setOpenMenuId((prev) => (prev === id ? null : id))
  }

  const handleEdit = (id: number) => {
    setOpenMenuId(null)
    router.push(`/equipment/${id}/edit`)
  }

  const handleDeleteClick = (id: number) => {
    setOpenMenuId(null)
    setDeleteTargetId(id)
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Equipment</h1>
          <p className="mt-1 text-sm text-white/40">Manage equipment inventory.</p>
        </div>

        <Link
          href="/equipment/add"
          className="flex items-center justify-center gap-2 self-start rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Dodaj sprzęt
        </Link>
      </div>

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
                      <div className="flex shrink-0 items-center gap-1">
                        {item.active ? (
                          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-2 py-0.5 text-xs text-green-400">
                            Active
                          </span>
                        ) : (
                          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/40">
                            Inactive
                          </span>
                        )}

                        {/* Dropdown menu */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => toggleMenu(item.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                            aria-label="Opcje"
                          >
                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                              <circle cx="12" cy="5" r="1.5" />
                              <circle cx="12" cy="12" r="1.5" />
                              <circle cx="12" cy="19" r="1.5" />
                            </svg>
                          </button>

                          {openMenuId === item.id && (
                            <>
                              <div
                                className="fixed inset-0 z-10"
                                onClick={() => setOpenMenuId(null)}
                              />
                              <div className="absolute right-0 top-8 z-20 min-w-[120px] rounded-lg border border-white/10 bg-[#0f1117] py-1 shadow-xl">
                                <button
                                  type="button"
                                  onClick={() => handleEdit(item.id)}
                                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z" />
                                  </svg>
                                  Edytuj
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteClick(item.id)}
                                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
                                >
                                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                  </svg>
                                  Usuń
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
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

            <Pagination
              page={data.page}
              total={data.total}
              limit={data.limit}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      {deleteTargetId !== null && (
        <ConfirmModal
          message="Czy na pewno chcesz usunąć ten element?"
          onConfirm={() => deleteMutation.mutate(deleteTargetId)}
          onCancel={() => setDeleteTargetId(null)}
          isLoading={deleteMutation.isPending}
        />
      )}
    </div>
  )
}
