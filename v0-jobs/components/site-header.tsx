"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const nav = [
  { href: "/", label: "Home" },
  { href: "/jobs", label: "Jobs" },
  { href: "/post-job", label: "Post a Job" },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="w-full border-b border-(--color-border) bg-(--color-background)">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Go to home">
          <img src="/brand-mark.jpg" alt="" className="h-8 w-8" />
          <span className="text-lg font-semibold tracking-tight">HireBoard</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors",
                pathname === item.href
                  ? "bg-(--color-secondary) text-(--color-secondary-foreground)"
                  : "text-(--color-muted-foreground) hover:bg-(--color-accent) hover:text-(--color-accent-foreground)",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/post-job">
            <Button size="sm">Post a Job</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
