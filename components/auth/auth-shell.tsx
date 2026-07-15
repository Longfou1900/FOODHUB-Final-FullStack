import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * Split-screen auth layout: form on the left, food imagery on the right.
 * Matches the FoodHub auth mockups (rounded outer card, mint background).
 */
export function AuthShell({
  children,
  image,
  imageAlt,
  imageSide = 'right',
}: {
  children: React.ReactNode
  image: string
  imageAlt: string
  imageSide?: 'left' | 'right'
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-mint/60 p-3 sm:p-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-card shadow-[0_30px_80px_-40px_rgba(20,80,40,0.45)] ring-1 ring-border/60 md:grid-cols-2">
        <div
          className={cn(
            'flex flex-col justify-center px-6 py-10 sm:px-12',
            imageSide === 'left' && 'md:order-2',
          )}
        >
          <div className="mx-auto w-full max-w-sm animate-fade-up">{children}</div>
        </div>

        <div
          className={cn(
            'relative hidden min-h-[560px] md:block',
            imageSide === 'left' && 'md:order-1',
          )}
        >
          <div className="absolute inset-3 overflow-hidden rounded-[1.6rem]">
            <Image
              src={image || '/placeholder.svg'}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 0px, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
