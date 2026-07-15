'use client'

import { useRouter } from 'next/navigation'
import { Check } from 'lucide-react'
import { AuthShell } from '@/components/auth/auth-shell'
import { PrimaryButton } from '@/components/auth/primary-button'
import { ThemeToggle } from '@/components/theme-toggle'

export default function AccountCreatedPage() {
  const router = useRouter()
  return (
    <AuthShell image="/auth/burgers.png" imageAlt="បឺហ្គឺ និងចៀន" imageSide="right">
      <div className="space-y-7 text-center">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold text-brand text-left">
            Account created!
          </h1>
          <ThemeToggle />
        </div>

        <div className="relative mx-auto flex size-44 items-center justify-center">
          <div className="absolute inset-0 animate-pop rounded-full bg-primary/15" />
          <div className="relative flex size-32 items-center justify-center rounded-full bg-primary shadow-xl shadow-primary/30">
            <Check className="size-16 text-primary-foreground" strokeWidth={3} />
          </div>
          <span className="absolute right-4 top-2 size-3 animate-float rounded-full bg-accent" />
          <span className="absolute bottom-4 left-2 size-2 animate-float-slow rounded-full bg-primary" />
        </div>

        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">គណនីរបស់អ្នកត្រូវបានបង្កើត</p>
          <p className="font-display text-2xl font-bold text-foreground">ដោយជោគជ័យ!</p>
        </div>

        <PrimaryButton type="button" onClick={() => router.push('/onboarding')}>
          បន្ត
        </PrimaryButton>
      </div>
    </AuthShell>
  )
}
