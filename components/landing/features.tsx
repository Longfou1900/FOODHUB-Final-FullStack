"use client"

import { useReveal } from "@/hooks/use-reveal"
import { Sparkles, Map, SlidersHorizontal, Heart } from "lucide-react"

const FEATURES = [
  {
    icon: Sparkles,
    title: "ការណែនាំដោយ AI",
    desc: "ស្វែងរកអាហារដែលសាកសមនឹងចំណូលចិត្តរបស់អ្នកដោយប្រើបញ្ញាសិប្បនិម្មិត។",
  },
  {
    icon: Map,
    title: "ផែនទីអាហារ AI",
    desc: "រកមើលហាងអាហារជិតបំផុតជាមួយការណែនាំផ្លូវឆ្លាតវៃ។",
  },
  {
    icon: SlidersHorizontal,
    title: "តម្រងឆ្លាតវៃ",
    desc: "ច្រោះតាមតម្លៃ ប្រភេទ របបអាហារ និងពេលវេលាបានយ៉ាងងាយ។",
  },
  {
    icon: Heart,
    title: "រក្សាទុកចំណូលចិត្ត",
    desc: "រក្សាទុកម្ហូបដែលអ្នកចូលចិត្ត ដើម្បីមើលពេលក្រោយ។",
  },
]

export function Features() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="reveal mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-primary md:text-4xl text-balance">
          មុខងារឆ្លាតវៃសម្រាប់អ្នក
        </h2>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          បច្ចេកវិទ្យាទំនើបដែលធ្វើឱ្យការស្វែងរកអាហារកាន់តែងាយស្រួល
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            className="reveal group rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-700 hover:-translate-y-2 hover:shadow-xl"
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <f.icon className="h-7 w-7" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
