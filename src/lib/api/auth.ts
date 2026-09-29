import { apiFetch } from './client'
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '@/types/auth'
import type { User } from '@/types/auth'

export const authApi = {
  login: (data: LoginRequest) =>
    apiFetch<LoginResponse>('/api/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  register: (data: RegisterRequest) =>
    apiFetch<RegisterResponse>('/api/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  me: () => apiFetch<User>('/api/me'),
}
