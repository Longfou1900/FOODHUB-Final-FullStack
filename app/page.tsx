"use client"

import Link from "next/link"
import { useAuth } from "@/components/auth/auth-provider"
import { BrandLogo } from "@/components/brand-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { SiteFooter } from "@/components/site-footer"

export default function LandingPage() {
  const { user } = useAuth()

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <BrandLogo />
          <nav className="hidden items-center gap-1 rounded-full border border-border bg-card px-2 py-1.5 md:flex">
            <span className="rounded-full px-4 py-1.5 text-sm font-medium text-brand">ទំព័រដើម</span>
            <Link
              href="#features"
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              អំពីយើង
            </Link>
            <Link
              href="/login"
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              មុខអាហារ
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href={user ? "/home" : "/register"}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:brightness-105 active:translate-y-px"
            >
              {user ? "ចូលទៅកាន់ App" : "បង្កើតគណនី"}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <div id="features">
          <Features />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
