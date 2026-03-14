'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signInWithGoogle } from '@/app/auth/actions'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(
        error.message === 'Invalid login credentials'
          ? 'Incorrect email or password.'
          : error.message
      )
      setLoading(false)
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080808] px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-10 text-center">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-[0.2em] text-[#f0ece4] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Cyora
          </Link>
          <p className="mt-2 text-sm text-[#f0ece4]/40 tracking-wide">
            Welcome back
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="email"
              className="text-xs tracking-[0.15em] uppercase text-[#f0ece4]/50"
            >
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-[#f0ece4]/15 bg-[#f0ece4]/5 text-[#f0ece4] placeholder:text-[#f0ece4]/20 focus-visible:ring-[#c8b89a]/50 focus-visible:border-[#c8b89a]/50"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="password"
              className="text-xs tracking-[0.15em] uppercase text-[#f0ece4]/50"
            >
              Password
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-[#f0ece4]/15 bg-[#f0ece4]/5 text-[#f0ece4] placeholder:text-[#f0ece4]/20 focus-visible:ring-[#c8b89a]/50 focus-visible:border-[#c8b89a]/50"
              placeholder="••••••••"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="rounded-md border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-400">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f0ece4] text-[#080808] tracking-wide hover:bg-[#c8b89a] transition-colors duration-300 disabled:opacity-50"
          >
            {loading ? 'Signing in…' : 'Log In'}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#f0ece4]/10" />
          <span className="text-xs tracking-[0.15em] text-[#f0ece4]/25 uppercase">or</span>
          <div className="h-px flex-1 bg-[#f0ece4]/10" />
        </div>

        {/* Google */}
        <form action={signInWithGoogle}>
          <Button
            type="submit"
            variant="outline"
            className="w-full border-[#f0ece4]/15 bg-transparent text-[#f0ece4]/70 tracking-wide hover:bg-[#f0ece4]/5 hover:text-[#f0ece4]"
          >
            <GoogleIcon />
            Continue with Google
          </Button>
        </form>

        {/* Sign up link */}
        <p className="mt-6 text-center text-xs text-[#f0ece4]/30">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="text-[#c8b89a] hover:text-[#f0ece4] transition-colors"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  )
}

function GoogleIcon() {
  return (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  )
}