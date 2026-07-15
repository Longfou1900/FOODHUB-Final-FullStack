'use client'

import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function TextField({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  autoComplete,
  error,
  required,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  autoComplete?: string
  error?: string
  required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={cn(
          'w-full rounded-xl border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground',
          'focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/15',
          error ? 'border-destructive' : 'border-border',
        )}
      />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}

export function PasswordField({
  label,
  id,
  placeholder,
  value,
  onChange,
  autoComplete,
  error,
  required,
}: {
  label: string
  id: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  autoComplete?: string
  error?: string
  required?: boolean
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          required={required}
          placeholder={placeholder}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          className={cn(
            'w-full rounded-xl border bg-muted/50 px-4 py-3 pr-12 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground',
            'focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/15',
            error ? 'border-destructive' : 'border-border',
          )}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'}
          className="absolute inset-y-0 right-0 flex items-center px-4 text-muted-foreground transition-colors hover:text-foreground"
        >
          {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </div>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
