'use client'

import { Moon, Sun } from 'lucide-react'
import { useAuth } from '@/components/auth/auth-provider'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useAuth()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'ប្តូរទៅ Light mode' : 'ប្តូរទៅ Dark mode'}
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-full text-accent transition-transform hover:scale-110 active:scale-95',
        className,
      )}
    >
      {isDark ? <Moon className="size-5" /> : <Sun className="size-5" />}
    </button>
  )
}
