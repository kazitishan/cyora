import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-[#f0ece4]">
      <Navbar />

      {/* Placeholder hero */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <h1
          className="text-[clamp(3rem,8vw,6rem)] font-light leading-[0.95] tracking-[-0.02em]"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Cyora
        </h1>
        <p className="mt-6 text-base text-[#f0ece4]/40 tracking-wide">
          Coming soon.
        </p>
        <div className="mt-10 flex gap-4">
          <Link href="/login">
            <Button
              variant="outline"
              className="border-[#f0ece4]/20 bg-transparent text-[#f0ece4] tracking-wide hover:bg-[#f0ece4]/10"
            >
              Log In
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-[#f0ece4] text-[#080808] tracking-wide hover:bg-[#c8b89a]">
              Sign Up
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}