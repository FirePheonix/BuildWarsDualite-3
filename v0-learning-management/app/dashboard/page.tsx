"use client"

import Link from "next/link"
import { Header } from "@/components/lms/header"
import { courses } from "@/lib/mock-data"
import { useProgress } from "@/lib/progress"
import { CourseCard } from "@/components/lms/course-card"

export default function DashboardPage() {
  const { progress, resetProgress } = useProgress()

  const withPct = courses.map((c) => {
    const completed = Object.values(progress[c.id]?.completed ?? {}).filter(Boolean).length
    const pct = Math.round((completed / c.lessons.length) * 100) || 0
    return { course: c, pct }
  })

  return (
    <main className="min-h-dvh">
      <Header />
      <section className="px-6 md:px-10 py-10">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Your dashboard</h1>
            <button
              className="text-sm text-foreground/70 underline underline-offset-4 hover:text-foreground"
              onClick={resetProgress}
            >
              Reset progress
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {withPct.map(({ course, pct }) => (
              <CourseCard key={course.id} course={course} progress={progress[course.id]} highlightPct={pct} />
            ))}
          </div>

          <p className="text-sm text-muted-foreground">Tip: progress is stored locally in your browser.</p>

          <div className="pt-4">
            <Link href="/courses" className="text-sm underline underline-offset-4">
              Browse more courses
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
