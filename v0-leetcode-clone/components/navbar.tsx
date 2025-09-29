"use client"

import Link from "next/link"

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-card/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight text-primary">
          CodeCrack
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Questions
          </Link>
          <a href="https://vercel.com/templates" target="_blank" rel="noreferrer" className="hover:text-foreground">
            Templates
          </a>
        </nav>
      </div>
    </header>
  )
}
