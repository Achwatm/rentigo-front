import type { Metadata } from 'next'
import Card from '@/components/ui/Card'

export const metadata: Metadata = { title: 'Dashboard — ReservationFlow' }

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-white/40">Welcome to ReservationFlow.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <h2 className="font-semibold text-white">Reservations</h2>
          <p className="mt-1 text-sm text-white/50">Manage all reservations.</p>
        </Card>
      </div>
    </div>
  )
}
