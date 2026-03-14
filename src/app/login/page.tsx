import { Button } from '@/components/ui/button'
import { signInWithGoogle } from '@/app/auth/actions'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">Welcome to Cyora</h1>
        <form action={signInWithGoogle}>
          <Button type="submit" variant="outline">
            Sign in with Google
          </Button>
        </form>
      </div>
    </div>
  )
}
