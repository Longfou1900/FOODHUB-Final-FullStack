import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Kantumruy_Pro, Moul, Poppins } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/auth/auth-provider'

const kantumruy = Kantumruy_Pro({
  subsets: ['khmer', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-kantumruy',
  display: 'swap',
})

const moul = Moul({
  subsets: ['khmer'],
  weight: '400',
  variable: '--font-moul',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'FoodHub · ហ្គូតហាប់',
  description:
    'ហ្គូតហាប់ — វេទិកាស្វែងរកអាហារឆ្លាតវៃ ដែលណែនាំអាហារ ផែនទី និងតម្រងតាមចំណូលចិត្តរបស់អ្នក',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5fbf6' },
    { media: '(prefers-color-scheme: dark)', color: '#12201a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="km"
      className={`${kantumruy.variable} ${moul.variable} ${poppins.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
