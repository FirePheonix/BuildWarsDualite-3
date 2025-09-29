"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b bg-card/40 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-14 flex items-center justify-between">
        <Link href="/" className="font-medium">
          StudyFlow
        </Link>
        <nav className="flex items-center gap-1">
          <Button variant="ghost" asChild>
            <Link href="/courses">Courses</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
