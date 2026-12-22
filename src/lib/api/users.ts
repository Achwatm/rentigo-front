import { apiFetch } from './client'
import type { User } from '@/types/auth'
import type { PaginatedResponse } from '@/types/api'

export const usersApi = {
  getUsers: (page = 1, limit = 20) =>
    apiFetch<PaginatedResponse<User>>(`/api/employee/users?page=${page}&limit=${limit}`),
  getEmployees: (page = 1, limit = 20) =>
    apiFetch<PaginatedResponse<User>>(`/api/manager/users?page=${page}&limit=${limit}`),
}
