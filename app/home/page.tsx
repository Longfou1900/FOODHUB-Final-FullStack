"use client"

import Link from "next/link"
import { ArrowRight, Sparkles, Users, UtensilsCrossed } from "lucide-react"
import { RouteGuard } from "@/components/auth/route-guard"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { useAuth } from "@/components/auth/auth-provider"

function HomeContent() {
  const { user } = useAuth()
  const members = user?.onboarding?.members ?? []
  const dietLabel = members.find((m) => m.dietType)?.dietType || "ស្តង់ដារ"

  return (
    <div className="flex min-h-dvh flex-col bg-mint/40">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="animate-fade-up rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <p className="text-sm font-medium text-muted-foreground">សូមស្វាគមន៍មកកាន់</p>
          <h1 className="mt-1 font-khmer-head text-3xl text-brand sm:text-4xl text-balance">
            {user?.name} 
          </h1>
          <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">
            គណនីរបស់អ្នកបានរៀបចំរួចរាល់។ ការស្វែងរកអាហារ ការណែនាំដោយ AI ផែនទី និងតម្រង
            នឹងមកដល់ក្នុងជំហានបន្ទាប់។
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatCard icon={<Users className="size-5" />} label="សមាជិកគ្រួសារ" value={`${members.length} នាក់`} />
            <StatCard
              icon={<UtensilsCrossed className="size-5" />}
              label="របបអាហារ"
              value={dietLabel}
            />
            <StatCard icon={<Sparkles className="size-5" />} label="ស្ថានភាព" value="សកម្ម" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:text-brand"
            >
              កែសម្រួលផ្ទះអាហារគ្រួសារ
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5">
      <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-semibold text-foreground">{value}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <RouteGuard requireOnboarded>
      <HomeContent />
    </RouteGuard>
  )
}
