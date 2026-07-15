'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Clock, Heart, House, LogOut, UtensilsCrossed } from 'lucide-react'
import { useAuth } from '@/components/auth/auth-provider'
import { BrandLogo } from '@/components/brand-logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

const NAV = [
  { label: 'ទំព័រដើម', href: '/home' },
  { label: 'អំពីយើង', href: '/home#about' },
  { label: 'ម្ហូបអាហារ', href: '/home#menu' },
]

export function SiteHeader() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const initial = user?.name?.charAt(0)?.toUpperCase() || 'ម'

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href={user ? '/home' : '/'} aria-label="FoodHub">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-card px-2 py-1.5 shadow-sm md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label="ម៉ឺនុយគណនី"
                aria-expanded={open}
                className="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground shadow-md transition-transform hover:scale-105 active:scale-95"
              >
                {initial}
              </button>
              <div
                className={cn(
                  'absolute right-0 mt-2 w-60 origin-top-right rounded-2xl border border-border bg-card p-2 shadow-xl transition-all',
                  open
                    ? 'pointer-events-auto scale-100 opacity-100'
                    : 'pointer-events-none scale-95 opacity-0',
                )}
              >
                <div className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {initial}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                    <p className="text-xs font-medium text-primary">Active</p>
                  </div>
                </div>
                <ul className="mt-1 py-1 text-sm">
                  <MenuItem icon={<Heart className="size-4" />} label="ពេញចិត្ត" />
                  <MenuItem icon={<Clock className="size-4" />} label="ប្រវត្តិ" />
                  <MenuItem
                    icon={<House className="size-4" />}
                    label="ផ្ទះអាហារគ្រួសារ"
                    onClick={() => router.push('/onboarding')}
                  />
                </ul>
                <div className="my-1 h-px bg-border" />
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    router.push('/login')
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                >
                  <LogOut className="size-4" />
                  ចាកចេញ
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:brightness-105 active:translate-y-px"
            >
              <UtensilsCrossed className="size-4" />
              បង្កើតគណនី
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

function MenuItem({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  onClick?: () => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-foreground transition-colors hover:bg-secondary hover:text-brand"
      >
        <span className="text-primary">{icon}</span>
        {label}
      </button>
    </li>
  )
}
