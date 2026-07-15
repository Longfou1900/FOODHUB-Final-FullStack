'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuth } from './auth-provider'
import { Loader2 } from 'lucide-react'

/**
 * Client-side route protection (mock auth).
 * - requireAuth: redirect to /login when there is no session.
 * - requireOnboarded: redirect to /onboarding when the user hasn't finished setup.
 */
export function RouteGuard({
  children,
  requireOnboarded = false,
}: {
  children: React.ReactNode
  requireOnboarded?: boolean
}) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return
    if (!user) {
      router.replace('/login')
      return
    }
    if (requireOnboarded && !user.onboarded) {
      router.replace('/onboarding')
    }
  }, [user, isLoading, requireOnboarded, router])

  if (isLoading || !user || (requireOnboarded && !user.onboarded)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return <>{children}</>
}
