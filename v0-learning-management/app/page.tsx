"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/lms/header"
import { CourseCard } from "@/components/lms/course-card"
import { courses } from "@/lib/mock-data"
import { useProgress } from "@/lib/progress"

export default function HomePage() {
  const { progress } = useProgress()

  return (
    <main className="min-h-dvh">
      <Header />
      <section className="px-6 md:px-10 py-14 md:py-20">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-[1.1fr,0.9fr] items-start">
          <div className="space-y-6">
            <h1 className="text-balance text-4xl md:text-5xl font-semibold tracking-tight">
              Learn faster with StudyFlow
            </h1>
            <p className="text-pretty text-muted-foreground md:text-lg">
              A clean, accessible learning experience with chapters, quizzes, and progress tracking — all in your
              browser.
            </p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/courses">Browse courses</Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/dashboard">Go to dashboard</Link>
              </Button>
            </div>
          </div>
          <Card className="bg-card/60 backdrop-blur">
            <CardContent className="p-6">
              <div className="aspect-video w-full rounded-md border bg-muted/30 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Hero preview</span>
              </div>
              <ul className="mt-6 grid gap-3 text-sm text-muted-foreground">
                <li>• Chapters & lessons</li>
                <li>• Inline quizzes</li>
                <li>• Client-side progress</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium">Featured courses</h2>
            <Button variant="ghost" asChild>
              <Link href="/courses">View all</Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} progress={progress[course.id]} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
