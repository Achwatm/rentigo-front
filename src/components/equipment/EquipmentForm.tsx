'use client'

import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { equipmentApi } from '@/lib/api/equipment'
import { ApiError } from '@/lib/api/client'
import type { EquipmentFormData } from '@/types/equipment'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

interface RawFormValues {
  name: string
  producer: string
  productionDate: string
  serialNumber: string
  active: boolean
  categoryIds: string
}

interface EquipmentFormProps {
  mode: 'add' | 'edit'
  equipmentId?: number
  defaultValues?: Partial<EquipmentFormData>
}

const inputClass =
  'block w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 transition-colors focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30'

const labelClass = 'block text-xs font-medium text-white/50 mb-1.5'
const fieldErrorClass = 'mt-1.5 text-xs text-red-400'

export default function EquipmentForm({ mode, equipmentId, defaultValues }: EquipmentFormProps) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [serverError, setServerError] = useState<string | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RawFormValues>({
    defaultValues: {
      name: defaultValues?.name ?? '',
      producer: defaultValues?.producer ?? '',
      productionDate: defaultValues?.productionDate ?? '',
      serialNumber: defaultValues?.serialNumber ?? '',
      active: defaultValues?.active ?? true,
      categoryIds: defaultValues?.categoryIds?.join(',') ?? '',
    },
  })

  const createMutation = useMutation({
    mutationFn: (formData: FormData) => equipmentApi.createEquipment(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] })
      router.push('/equipment')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (formData: FormData) => equipmentApi.updateEquipment(equipmentId!, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] })
      router.push('/equipment')
    },
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) {
      setImagePreview(null)
      return
    }
    const url = URL.createObjectURL(file)
    setImagePreview(url)
  }

  const onSubmit = async (raw: RawFormValues) => {
    setServerError(null)

    const categoryIds = raw.categoryIds
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number)
      .filter((n) => !isNaN(n))

    const formData = new FormData()
    formData.append('name', raw.name)
    formData.append('producer', raw.producer)
    formData.append('productionDate', raw.productionDate)
    formData.append('serialNumber', raw.serialNumber)
    formData.append('active', String(raw.active))
    categoryIds.forEach((id) => formData.append('categoryIds', String(id)))

    const file = fileInputRef.current?.files?.[0]
    if (file) {
      formData.append('image', file)
    }

    try {
      if (mode === 'add') {
        await createMutation.mutateAsync(formData)
      } else {
        await updateMutation.mutateAsync(formData)
      }
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Wystąpił nieoczekiwany błąd.')
    }
  }

  const isPending = isSubmitting || createMutation.isPending || updateMutation.isPending

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {serverError && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="name" className={labelClass}>Nazwa</label>
        <input
          id="name"
          type="text"
          placeholder="Nazwa sprzętu"
          {...register('name', { required: 'Nazwa jest wymagana.' })}
          className={inputClass}
        />
        {errors.name && <p className={fieldErrorClass}>{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="producer" className={labelClass}>Producent</label>
        <input
          id="producer"
          type="text"
          placeholder="Nazwa producenta"
          {...register('producer', { required: 'Producent jest wymagany.' })}
          className={inputClass}
        />
        {errors.producer && <p className={fieldErrorClass}>{errors.producer.message}</p>}
      </div>

      <div>
        <label htmlFor="productionDate" className={labelClass}>Data produkcji</label>
        <input
          id="productionDate"
          type="date"
          {...register('productionDate', { required: 'Data produkcji jest wymagana.' })}
          className={inputClass}
        />
        {errors.productionDate && <p className={fieldErrorClass}>{errors.productionDate.message}</p>}
      </div>

      <div>
        <label htmlFor="serialNumber" className={labelClass}>Numer seryjny</label>
        <input
          id="serialNumber"
          type="text"
          placeholder="np. SN-123456"
          {...register('serialNumber', { required: 'Numer seryjny jest wymagany.' })}
          className={inputClass}
        />
        {errors.serialNumber && <p className={fieldErrorClass}>{errors.serialNumber.message}</p>}
      </div>

      <div>
        <label htmlFor="categoryIds" className={labelClass}>
          ID kategorii <span className="text-white/30">(oddzielone przecinkami, np. 1,2,3)</span>
        </label>
        <input
          id="categoryIds"
          type="text"
          placeholder="1,2,3"
          {...register('categoryIds')}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="image" className={labelClass}>Zdjęcie</label>
        {imagePreview && (
          <div className="mb-2 h-32 w-32 overflow-hidden rounded-lg border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagePreview} alt="Podgląd" className="h-full w-full object-cover" />
          </div>
        )}
        <input
          id="image"
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="block w-full text-sm text-white/50 file:mr-4 file:rounded-lg file:border file:border-white/10 file:bg-white/5 file:px-4 file:py-2 file:text-sm file:text-white/70 file:transition-colors hover:file:bg-white/10"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="active"
          type="checkbox"
          {...register('active')}
          className="h-4 w-4 rounded border-white/20 bg-white/5 accent-blue-500"
        />
        <label htmlFor="active" className="text-sm text-white/70">Aktywny</label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.push('/equipment')}
          disabled={isPending}
          className="rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/10 disabled:opacity-50"
        >
          Anuluj
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 disabled:opacity-50"
        >
          {isPending && <LoadingSpinner size="sm" />}
          {mode === 'add' ? 'Dodaj sprzęt' : 'Zapisz zmiany'}
        </button>
      </div>
    </form>
  )
}
