'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-mint/70">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center sm:py-24">
        <h1 className="mx-auto max-w-3xl font-khmer-head text-4xl leading-tight text-brand text-balance sm:text-5xl">
          ស្វែងរកអាហារ<span className="text-accent">ដែលត្រូវនឹង</span>
          <br />
          ចំណូលចិត្តរបស់អ្នក
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
          ស្វែងរកម្ហូបដែលសាកសមនឹងអ្នក ជាមួយការណែនាំដ៏ឆ្លាតវៃ ដែលស្របតាមចំណូលចិត្ត
          របស់អ្នក អាហារជិតបំផុត និងតម្លៃសមរម្យ។
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-105 active:translate-y-px"
          >
            ចាប់ផ្តើមឥឡូវនេះ
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:text-brand"
          >
            ចូលគណនី
          </Link>
        </div>

        <div className="relative mx-auto mt-12 flex max-w-2xl items-center justify-center">
          <span className="absolute left-0 top-8 hidden font-khmer-head text-sm text-brand/80 sm:block">
            សុវត្ថិភាពក្នុងការញ៉ាំ
          </span>
          <span className="absolute right-0 top-8 hidden font-khmer-head text-sm text-brand/80 sm:block">
            នៅជិតអ្នកបំផុត
          </span>
          <div className="relative size-64 sm:size-80">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />
            <Image
              src="/hero-salad.png"
              alt="ចានសាឡាត់បន្លែ"
              fill
              priority
              sizes="(max-width: 640px) 16rem, 20rem"
              className="animate-float object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
