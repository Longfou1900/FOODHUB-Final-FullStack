import { cn } from '@/lib/utils'

/**
 * FoodHub wordmark in Khmer: "ហ្គូត" (green) + "ហាប់" (orange).
 */
export function BrandLogo({
  className,
  size = 'md',
}: {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  }
  return (
    <span
      className={cn(
        'font-khmer-head leading-none tracking-tight select-none',
        sizes[size],
        className,
      )}
    >
      <span className="text-brand">ហ្គូត</span>
      <span className="text-accent">ហាប់</span>
    </span>
  )
}
