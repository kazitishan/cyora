'use client'

import { Button } from '@/components/ui/button'
import { signOut } from '@/app/auth/actions'

export function SignOutButton() {
  return (
    <form action={signOut}>
      <Button
        type="submit"
        variant="outline"
        size="sm"
        className="border-[#f0ece4]/20 bg-transparent text-[#f0ece4] tracking-wide hover:bg-[#f0ece4]/10 hover:text-[#f0ece4]"
      >
        Log Out
      </Button>
    </form>
  )
}