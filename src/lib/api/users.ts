import { apiFetch } from './client'
import type { User } from '@/types/auth'
import type { PaginatedResponse } from '@/types/api'

export const usersApi = {
  getUsers: () => apiFetch<PaginatedResponse<User>>('/api/employee/users'),
  getEmployees: () => apiFetch<PaginatedResponse<User>>('/api/manager/users'),
}
