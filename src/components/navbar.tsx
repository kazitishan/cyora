import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { SignOutButton } from '@/components/sign-out-button'

export async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <nav className="flex items-center justify-between px-8 py-6 md:px-16">
      <Link
        href="/"
        className="text-xl font-semibold tracking-[0.2em] text-[#f0ece4] uppercase"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        Cyora
      </Link>

      {user ? (
        <SignOutButton />
      ) : (
        <Link href="/login">
          <Button
            variant="outline"
            size="sm"
            className="border-[#f0ece4]/20 bg-transparent text-[#f0ece4] tracking-wide hover:bg-[#f0ece4]/10 hover:text-[#f0ece4]"
          >
            Log In
          </Button>
        </Link>
      )}
    </nav>
  )
}