import { redirect } from 'next/navigation'

// The middleware handles auth-based redirects.
// This root route simply points to the main app entry point.
export default function RootPage() {
  redirect('/dashboard')
}
