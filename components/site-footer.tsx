'use client'

import Link from 'next/link'
import type { SVGProps } from 'react'
import { BrandLogo } from '@/components/brand-logo'

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </svg>
  )
}

function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.29L17.61 20.65Z" />
    </svg>
  )
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.57V8.43L15.82 12 9.6 15.57Z" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">វេទិការបស់យើង</p>
          <BrandLogo size="lg" />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">បណ្តាញសង្គម</p>
          <div className="flex gap-3">
            {[FacebookIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media"
                className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary transition-transform hover:scale-110"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">តំណភ្ជាប់</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/home" className="hover:text-brand">ទំព័រដើម</Link></li>
            <li><Link href="/home#about" className="hover:text-brand">អំពីយើង</Link></li>
            <li><Link href="/home#menu" className="hover:text-brand">ម្ហូបអាហារ</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">ឧបត្ថម្ភ និងរៀបចំដោយ</p>
          <div className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              iS
            </span>
            <span className="font-display text-lg font-bold text-foreground">iSTAD</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-sm text-muted-foreground">
        © 2026 FoodHub | រក្សាសិទ្ធិគ្រប់យ៉ាង
      </div>
    </footer>
  )
}
