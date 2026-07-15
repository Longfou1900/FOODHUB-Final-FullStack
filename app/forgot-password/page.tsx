'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AuthShell } from '@/components/auth/auth-shell'
import { TextField } from '@/components/auth/field'
import { PrimaryButton } from '@/components/auth/primary-button'
import { LockIllustration } from '@/components/auth/lock-illustration'
import { ThemeToggle } from '@/components/theme-toggle'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ')
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => {
      router.push(`/verify-otp?email=${encodeURIComponent(email)}`)
    }, 700)
  }

  return (
    <AuthShell image="/auth/lemon.png" imageAlt="ក្រូចឆ្មារ" imageSide="right">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/login"
            className="inline-flex size-9 items-center justify-center rounded-full text-primary transition-colors hover:bg-muted"
            aria-label="ត្រឡប់ក្រោយ"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <ThemeToggle />
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-brand">Forgot Password?</h1>
          <p className="mt-1 text-sm text-muted-foreground">កុំបារម្ភ យើងជួយអ្នកបាន។</p>
        </div>

        <LockIllustration />

        <TextField
          label="អាសយដ្ឋានអ៊ីមែល"
          id="email"
          type="email"
          placeholder="បញ្ចូលអ៊ីមែល"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          error={error}
        />

        <PrimaryButton loading={loading}>ផ្ញើកូដ</PrimaryButton>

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
