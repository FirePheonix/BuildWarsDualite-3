import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-10 md:py-16 max-w-md">
      <h1 className="font-serif text-3xl font-semibold">Welcome back</h1>
      <p className="text-muted-foreground mt-2">Sign in to continue to Bandhan.</p>
      <form className="mt-6 space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" className="mt-2" />
        </div>
        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </form>
      <p className="text-sm mt-4">
        New here?{" "}
        <Link href="/auth/signup" className="text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  )
}
