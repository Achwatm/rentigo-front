import { apiFetch } from './client'
import type { Equipment } from '@/types/equipment'
import type { PaginatedResponse } from '@/types/api'

export const equipmentApi = {
  getEquipment: () => apiFetch<PaginatedResponse<Equipment>>('/api/equipment'),
}
