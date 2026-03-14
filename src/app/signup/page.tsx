'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signInWithGoogle } from '@/app/auth/actions'

type Step = 'form' | 'sent'

export default function SignUpPage() {
  const searchParams = useSearchParams()
  const tokenError = searchParams.get('error')

  const [step, setStep] = useState<Step>('form')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(
    tokenError === 'invalid_token'
      ? 'That confirmation link is invalid or has expired. Please sign up again.'
      : null
  )
  const [loading, setLoading] = useState(false)

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    const supabase = createClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    // Empty identities means this email is already registered
    if (data.user && data.user.identities?.length === 0) {
      setError('An account with this email already exists.')
      setLoading(false)
      return
    }

    setStep('sent')
    setLoading(false)
  }

  // ── Confirmation sent screen ───────────────────────────────────────────────
  if (step === 'sent') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] px-4">
        <div className="w-full max-w-sm text-center">
          <div className="mb-6 text-4xl">✉️</div>
          <h2
            className="mb-3 text-2xl font-light text-[#f0ece4]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Check your email
          </h2>
          <p className="text-sm leading-relaxed text-[#f0ece4]/45">
            We sent a confirmation link to{' '}
            <span className="text-[#c8b89a]">{email}</span>.
            <br />
            Click it to finish creating your account.
          </p>
          <p className="mt-6 text-xs text-[#f0ece4]/25">
            Didn&apos;t receive it? Check your spam folder, or{' '}
            <button
              onClick={() => setStep('form')}
              className="text-[#c8b89a] hover:text-[#f0ece4] transition-colors"
            >
              try again
            </button>
            .
          </p>
        </div>
      </main>
    )
  }

  // ── Sign up form ───────────────────────────────────────────────────────────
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
            Create your account
          </p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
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
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-[#f0ece4]/15 bg-[#f0ece4]/5 text-[#f0ece4] placeholder:text-[#f0ece4]/20 focus-visible:ring-[#c8b89a]/50 focus-visible:border-[#c8b89a]/50"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="confirmPassword"
              className="text-xs tracking-[0.15em] uppercase text-[#f0ece4]/50"
            >
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border-[#f0ece4]/15 bg-[#f0ece4]/5 text-[#f0ece4] placeholder:text-[#f0ece4]/20 focus-visible:ring-[#c8b89a]/50 focus-visible:border-[#c8b89a]/50"
              placeholder="••••••••"
            />
          </div>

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
            {loading ? 'Sending link…' : 'Sign Up'}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#f0ece4]/10" />
          <span className="text-xs tracking-[0.15em] text-[#f0ece4]/25 uppercase">or</span>
          <div className="h-px flex-1 bg-[#f0ece4]/10" />
        </div>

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

        <p className="mt-6 text-center text-xs text-[#f0ece4]/30">
          Already have an account?{' '}
          <Link
            href="/login"
            className="text-[#c8b89a] hover:text-[#f0ece4] transition-colors"
          >
            Log In
          </Link>
        </p>
      </div>
    </main>
  )
}

function GoogleIcon() {
  return (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}