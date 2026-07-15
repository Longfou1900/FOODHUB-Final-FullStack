'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { OnboardingData, StoredUser } from '@/lib/types'

const STORAGE_KEY = 'foodhub.session'
const THEME_KEY = 'foodhub.theme'

type AuthState = {
  user: StoredUser | null
  isLoading: boolean
  theme: 'light' | 'dark'
  toggleTheme: () => void
  register: (name: string, email: string) => void
  login: (email: string) => void
  logout: () => void
  completeOnboarding: (data: OnboardingData) => void
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw) as StoredUser)
      const storedTheme = localStorage.getItem(THEME_KEY) as
        | 'light'
        | 'dark'
        | null
      if (storedTheme) {
        setTheme(storedTheme)
        document.documentElement.classList.toggle('dark', storedTheme === 'dark')
      }
    } catch {
      // ignore
    }
    setIsLoading(false)
  }, [])

  const persist = useCallback((next: StoredUser | null) => {
    setUser(next)
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  const register = useCallback(
    (name: string, email: string) => {
      persist({ name, email, onboarded: false })
    },
    [persist],
  )

  const login = useCallback(
    (email: string) => {
      const name = email.split('@')[0] || 'អ្នកប្រើ'
      persist({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email,
        onboarded: true,
      })
    },
    [persist],
  )

  const logout = useCallback(() => {
    persist(null)
  }, [persist])

  const completeOnboarding = useCallback(
    (data: OnboardingData) => {
      setUser((prev) => {
        if (!prev) return prev
        const next: StoredUser = {
          ...prev,
          onboarded: true,
          onboarding: { ...data, completedAt: new Date().toISOString() },
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        return next
      })
    },
    [],
  )

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      localStorage.setItem(THEME_KEY, next)
      document.documentElement.classList.toggle('dark', next === 'dark')
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      user,
      isLoading,
      theme,
      toggleTheme,
      register,
      login,
      logout,
      completeOnboarding,
    }),
    [user, isLoading, theme, toggleTheme, register, login, logout, completeOnboarding],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
