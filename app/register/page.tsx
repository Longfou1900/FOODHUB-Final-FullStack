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

export default function RegisterPage() {
  const { register } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ'
    if (password.length < 6) next.password = 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួ'
    if (confirm !== password) next.confirm = 'ពាក្យសម្ងាត់មិនត្រូវគ្នា'
    if (!agree) next.agree = 'សូមយល់ព្រមតាមគោលការណ៍ឯកជនភាព'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const name = email.split('@')[0] || 'អ្នកប្រើ'
    setTimeout(() => {
      register(name.charAt(0).toUpperCase() + name.slice(1), email)
      router.push('/account-created')
    }, 800)
  }

  return (
    <AuthShell image="/auth/chili-oil.png" imageAlt="ប្រេងម្ទេសក្រហម" imageSide="right">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-brand">Create Account</h1>
            <p className="mt-1 text-sm text-muted-foreground">ចុះឈ្មោះដើម្បីបន្ត</p>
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

        <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="size-4 rounded border-border accent-primary"
          />
          យល់ព្រមតាមគោលការណ៍ឯកជនភាព
        </label>
        {errors.agree ? <p className="-mt-2 text-xs text-destructive">{errors.agree}</p> : null}

        <PrimaryButton loading={loading}>បង្កើតគណនី</PrimaryButton>

        <SocialRow />

        <p className="text-center text-sm text-muted-foreground">
          មានគណនីរួចហើយ?{' '}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            ចូល
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
