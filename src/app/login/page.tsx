import type { Metadata } from 'next'
import Link from 'next/link'
import LoginForm from '@/components/auth/LoginForm'

export const metadata: Metadata = { title: 'Log in — ReservationFlow' }

interface LoginPageProps {
  searchParams: Promise<{ registered?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { registered } = await searchParams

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
            <h1 className="text-4xl font-semibold tracking-tight text-white">Log in</h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Log in to your account and seamlessly continue managing your
              reservations just where you left off.
            </p>
          </div>

          {registered && (
            <div className="mb-6 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
              Account created successfully. You can now sign in.
            </div>
          )}

          <LoginForm />

          <p className="mt-7 text-center text-sm text-white/40">
            Didn&apos;t have an account?{' '}
            <Link href="/register" className="text-blue-400 hover:text-blue-300 transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
