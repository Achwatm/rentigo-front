'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { authApi } from '@/lib/api/auth'
import { ApiError } from '@/lib/api/client'
import type { RegisterRequest } from '@/types/auth'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

const inputClass =
  'block w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 transition-colors focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30'

const fieldErrorClass = 'mt-1.5 text-xs text-red-400'

export default function RegisterForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<RegisterRequest>()

  const onSubmit = async (data: RegisterRequest) => {
    setServerError(null)
    try {
      await authApi.register(data)
      // Registration does not return a token — redirect to login
      router.push('/login?registered=1')
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'An unexpected error occurred.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {serverError && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {serverError}
        </div>
      )}

      <div>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          {...register('name', { required: 'Name is required.' })}
          className={inputClass}
        />
        {errors.name && <p className={fieldErrorClass}>{errors.name.message}</p>}
      </div>

      <div>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          {...register('email', {
            required: 'Email is required.',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email.' },
          })}
          className={inputClass}
        />
        {errors.email && <p className={fieldErrorClass}>{errors.email.message}</p>}
      </div>

      <div>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password"
          {...register('password', {
            required: 'Password is required.',
            minLength: { value: 8, message: 'Password must be at least 8 characters.' },
          })}
          className={inputClass}
        />
        {errors.password && <p className={fieldErrorClass}>{errors.password.message}</p>}
      </div>

      <div>
        <input
          id="password_confirmation"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your password"
          {...register('password_confirmation', {
            required: 'Please confirm your password.',
            validate: (value) => value === getValues('password') || 'Passwords do not match.',
          })}
          className={inputClass}
        />
        {errors.password_confirmation && (
          <p className={fieldErrorClass}>{errors.password_confirmation.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50"
      >
        {isSubmitting && <LoadingSpinner size="sm" />}
        {isSubmitting ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  )
}
