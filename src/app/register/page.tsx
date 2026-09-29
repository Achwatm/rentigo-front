import type { Metadata } from 'next'
import Link from 'next/link'
import RegisterForm from '@/components/auth/RegisterForm'

export const metadata: Metadata = { title: 'Create account — ReservationFlow' }

export default function RegisterPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(30,40,120,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Glassmorphism card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 px-8 py-10 shadow-2xl backdrop-blur-2xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-white">Sign up</h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Create your account and start managing your reservations.
            </p>
          </div>

          <RegisterForm />

          <p className="mt-7 text-center text-sm text-white/40">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
