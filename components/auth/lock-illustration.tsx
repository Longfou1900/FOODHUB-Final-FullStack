export function LockIllustration() {
  return (
    <div className="relative mx-auto flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-mint">
      <div className="absolute left-6 top-6 rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
        ****
      </div>
      <div className="absolute right-6 top-8 size-3 rounded-full border-2 border-primary/40" />
      <div className="absolute bottom-6 left-10 size-2 rounded-full bg-accent/50" />
      <svg viewBox="0 0 120 120" className="size-28 animate-float" aria-hidden>
        <rect x="30" y="52" width="60" height="48" rx="10" className="fill-primary/85" />
        <rect x="42" y="30" width="36" height="34" rx="18" fill="none" className="stroke-primary" strokeWidth="8" />
        <circle cx="60" cy="72" r="7" className="fill-primary-foreground" />
        <rect x="57" y="76" width="6" height="12" rx="3" className="fill-primary-foreground" />
        <circle cx="90" cy="46" r="9" className="fill-accent" />
        <rect x="88" y="46" width="18" height="5" rx="2.5" className="fill-accent" />
      </svg>
    </div>
  )
}
