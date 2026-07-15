'use client'

import { useRouter } from 'next/navigation'
import { ShieldCheck } from 'lucide-react'
import { PrimaryButton } from '@/components/auth/primary-button'
import { ThemeToggle } from '@/components/theme-toggle'
import { BrandLogo } from '@/components/brand-logo'

export default function PasswordChangedPage() {
  const router = useRouter()
  return (
    <main className="flex min-h-screen items-center justify-center bg-mint/60 p-4">
      <div className="w-full max-w-md animate-fade-up rounded-[2rem] bg-card p-8 text-center shadow-[0_30px_80px_-40px_rgba(20,80,40,0.45)] ring-1 ring-border/60">
        <div className="mb-8 flex items-center justify-between">
          <BrandLogo />
          <ThemeToggle />
        </div>

        <div className="relative mx-auto mb-6 flex size-40 items-center justify-center">
          <div className="absolute inset-0 animate-pop rounded-full bg-primary/15" />
          <div className="relative flex size-28 items-center justify-center rounded-full bg-primary shadow-xl shadow-primary/30">
            <ShieldCheck className="size-14 text-primary-foreground" strokeWidth={2.5} />
          </div>
        </div>

        <h1 className="font-display text-2xl font-bold text-brand">ជោគជ័យ!</h1>
        <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground text-pretty">
          ពាក្យសម្ងាត់របស់អ្នកត្រូវបានផ្លាស់ប្តូរដោយជោគជ័យ។ ឥឡូវនេះអ្នកអាចចូលគណនីវិញ។
        </p>

        <div className="mt-8">
          <PrimaryButton type="button" onClick={() => router.push('/login')}>
            ត្រឡប់ទៅចូលគណនី
          </PrimaryButton>
        </div>
      </div>
    </main>
  )
}
