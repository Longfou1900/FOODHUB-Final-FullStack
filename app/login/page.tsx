'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AuthShell } from '@/components/auth/auth-shell'
import { useAuth } from '@/components/auth/auth-provider'
import { TextField, PasswordField } from '@/components/auth/field'
import { PrimaryButton } from '@/components/auth/primary-button'
import { SocialRow } from '@/components/auth/social-row'
import { ThemeToggle } from '@/components/theme-toggle'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string; agree?: string }>({})

  function validate() {
    const next: typeof errors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ'
    if (password.length < 6) next.password = 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួ'
    if (!agree) next.agree = 'សូមយល់ព្រមតាមគោលការណ៍ឯកជនភាព'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      login(email)
      router.push('/home')
    }, 700)
  }

  return (
    <AuthShell image="/auth/green-cake.png" imageAlt="នំម៉ាតឆាបៃតង">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-brand">Login Account</h1>
            <p className="mt-1 text-sm text-muted-foreground">ចូលគណនីដើម្បីបន្ត</p>
          </div>
          <ThemeToggle />
        </div>

        <TextField
          label="អាសយដ្ឋានអ៊ីមែល"
          id="email"
          type="email"
          placeholder="បញ្ចូលអ៊ីមែល"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          error={errors.email}
        />
        <PasswordField
          label="ពាក្យសម្ងាត់"
          id="password"
          placeholder="បញ្ចូលពាក្យសម្ងាត់"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="size-4 rounded border-border accent-primary"
            />
            យល់ព្រមតាមគោលការណ៍ឯកជនភាព
          </label>
          <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
            ភ្លេចពាក្យសម្ងាត់?
          </Link>
        </div>
        {errors.agree ? <p className="-mt-2 text-xs text-destructive">{errors.agree}</p> : null}

        <PrimaryButton loading={loading}>ចូល</PrimaryButton>

        <SocialRow onPick={() => { login(email || 'guest@foodhub.app'); router.push('/home') }} />

        <p className="text-center text-sm text-muted-foreground">
          មិនទាន់មានគណនី?{' '}
          <Link href="/register" className="font-semibold text-brand hover:underline">
            បង្កើតគណនី
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
