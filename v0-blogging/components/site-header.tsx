"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const nav = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="border-b bg-background">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-xl text-primary">
          {"<"}BlogKit{"/>"}
          <span className="sr-only">BlogKit Home</span>
        </Link>
        <nav className="flex items-center gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2 rounded-md text-sm transition-colors",
                pathname === item.href
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="default" className="ml-2">
            <Link href="/blog">Read Posts</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
