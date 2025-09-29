import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function SignupPage() {
  return (
    <div className="container mx-auto px-4 py-10 md:py-16 max-w-xl">
      <h1 className="font-serif text-3xl font-semibold">Create your account</h1>
      <p className="text-muted-foreground mt-2">Join Bandhan and start your search.</p>
      <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="confirm">Confirm Password</Label>
          <Input id="confirm" type="password" className="mt-2" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="role">Creating profile for</Label>
          <select id="role" className="mt-2 w-full rounded-md border bg-background px-3 py-2">
            <option>Self</option>
            <option>Son</option>
            <option>Daughter</option>
            <option>Sibling</option>
            <option>Relative</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <Button type="submit" className="w-full">
            Create Account
          </Button>
        </div>
      </form>
      <p className="text-sm mt-4">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
