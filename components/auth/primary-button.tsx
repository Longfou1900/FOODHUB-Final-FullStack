'use client'

import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PrimaryButton({
  children,
  loading,
  className,
  type = 'submit',
  onClick,
  disabled,
}: {
  children: React.ReactNode
  loading?: boolean
  className?: string
  type?: 'submit' | 'button'
  onClick?: () => void
  disabled?: boolean
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all',
        'hover:brightness-105 hover:shadow-primary/35 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : null}
      {children}
    </button>
  )
}
