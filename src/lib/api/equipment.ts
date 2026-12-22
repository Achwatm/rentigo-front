import { apiFetch } from './client'
import type { Equipment } from '@/types/equipment'
import type { PaginatedResponse } from '@/types/api'

export const equipmentApi = {
  getEquipment: (page = 1, limit = 12) =>
    apiFetch<PaginatedResponse<Equipment>>(`/api/equipment?page=${page}&limit=${limit}`),

  createEquipment: (formData: FormData) =>
    apiFetch<Equipment>('/api/employee/equipment', {
      method: 'POST',
      body: formData,
    }),

  updateEquipment: (id: number, formData: FormData) =>
    apiFetch<Equipment>(`/api/employee/equipment/${id}`, {
      method: 'PUT',
      body: formData,
    }),

  deleteEquipment: (id: number) =>
    apiFetch<void>(`/api/employee/equipment/${id}`, {
      method: 'DELETE',
    }),
}
