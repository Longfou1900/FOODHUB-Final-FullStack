'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AuthShell } from '@/components/auth/auth-shell'
import { PasswordField } from '@/components/auth/field'
import { PrimaryButton } from '@/components/auth/primary-button'
import { LockIllustration } from '@/components/auth/lock-illustration'
import { ThemeToggle } from '@/components/theme-toggle'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (password.length < 6) next.password = 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួ'
    if (confirm !== password) next.confirm = 'ពាក្យសម្ងាត់មិនត្រូវគ្នា'
    setErrors(next)
    if (Object.keys(next).length) return
    setLoading(true)
    setTimeout(() => router.push('/password-changed'), 800)
  }

  return (
    <AuthShell image="/auth/chicken-plate.png" imageAlt="ចានសាច់មាន់អាំង" imageSide="right">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/verify-otp"
            className="inline-flex size-9 items-center justify-center rounded-full text-primary transition-colors hover:bg-muted"
            aria-label="ត្រឡប់ក្រោយ"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <ThemeToggle />
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-brand">New Password?</h1>
          <p className="mt-1 text-sm text-muted-foreground">បង្កើតពាក្យសម្ងាត់ថ្មីរបស់អ្នក។</p>
        </div>

        <LockIllustration />

        <PasswordField
          label="ពាក្យសម្ងាត់ថ្មី"
          id="password"
          placeholder="បង្កើតពាក្យសម្ងាត់"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          error={errors.password}
        />
        <PasswordField
          label="បញ្ជាក់ពាក្យសម្ងាត់"
          id="confirm"
          placeholder="បញ្ចូលពាក្យសម្ងាត់ម្តងទៀត"
          value={confirm}
          onChange={setConfirm}
          autoComplete="new-password"
          error={errors.confirm}
        />

        <PrimaryButton loading={loading}>កំណត់ពាក្យសម្ងាត់ឡើងវិញ</PrimaryButton>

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
