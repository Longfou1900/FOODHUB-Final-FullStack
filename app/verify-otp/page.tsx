'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useRef, useState } from 'react'
import { ArrowLeft, BadgeCheck } from 'lucide-react'
import { AuthShell } from '@/components/auth/auth-shell'
import { PrimaryButton } from '@/components/auth/primary-button'
import { ThemeToggle } from '@/components/theme-toggle'

function OtpInner() {
  const router = useRouter()
  const params = useSearchParams()
  const email = params.get('email') || 'youremail@gmail.com'
  const [digits, setDigits] = useState(['', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  function setDigit(i: number, v: string) {
    const val = v.replace(/\D/g, '').slice(-1)
    setDigits((prev) => {
      const next = [...prev]
      next[i] = val
      return next
    })
    if (val && i < 3) inputs.current[i + 1]?.focus()
  }

  function handleKey(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[i] && i > 0) inputs.current[i - 1]?.focus()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (digits.some((d) => d === '')) {
      setError('សូមបញ្ចូលកូដ ៤ ខ្ទង់')
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => router.push('/reset-password'), 700)
  }

  return (
    <AuthShell image="/auth/green-soda.png" imageAlt="ភេសជ្ជៈបៃតង" imageSide="right">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/forgot-password"
            className="inline-flex size-9 items-center justify-center rounded-full text-primary transition-colors hover:bg-muted"
            aria-label="ត្រឡប់ក្រោយ"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <ThemeToggle />
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-brand">Verifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">បញ្ចូលកូដដើម្បីបន្ត</p>
        </div>

        <div className="flex flex-col items-center gap-3 rounded-2xl bg-secondary/60 py-6">
          <BadgeCheck className="size-14 text-primary" />
          <p className="px-6 text-center text-sm font-medium text-foreground text-pretty">
            យើងបានផ្ញើកូដទៅ{' '}
            <span className="font-semibold text-brand">{email}</span>
          </p>
        </div>

        <div className="flex justify-center gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el
              }}
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => handleKey(i, e)}
              aria-label={`ខ្ទង់ទី ${i + 1}`}
              className="size-16 rounded-xl border-2 border-primary/40 bg-card text-center text-2xl font-bold text-foreground outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
            />
          ))}
        </div>
        {error ? <p className="text-center text-xs text-destructive">{error}</p> : null}

        <PrimaryButton loading={loading}>បន្ត</PrimaryButton>

        <p className="text-center text-sm text-muted-foreground">
          មិនបានទទួលកូដ?{' '}
          <button type="button" className="font-semibold text-primary hover:underline">
            ផ្ញើម្តងទៀត
          </button>
        </p>

        <Link
          href="/login"
          className="flex items-center justify-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          ត្រឡប់ទៅចូលគណនី?
        </Link>
      </form>
    </AuthShell>
  )
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-mint/60" />}>
      <OtpInner />
    </Suspense>
  )
}
