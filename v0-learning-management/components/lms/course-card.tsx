"use client"

import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ProgressBar } from "./progress-bar"
import type { Course } from "@/lib/mock-data"

export function CourseCard({
  course,
  progress,
  highlightPct,
}: {
  course: Course
  progress?: { completed: Record<string, boolean> }
  highlightPct?: number
}) {
  const pct =
    highlightPct ??
    Math.round(((Object.values(progress?.completed ?? {}).filter(Boolean).length || 0) / course.lessons.length) * 100)

  const firstLesson = course.lessons[0]

  return (
    <Card className="bg-card/60 hover:bg-card/70 transition-colors">
      <CardHeader className="p-0">
        <div className="aspect-video w-full rounded-t-lg bg-[var(--muted)] flex items-center justify-center text-muted-foreground">
          <img
            src="/course-cover-illustration.jpg"
            alt={`${course.title} cover`}
            className="w-full h-full object-cover rounded-t-lg"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 grid gap-2">
        <h3 className="font-medium">{course.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
        <ProgressBar value={pct} />
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/learn/${course.id}/${firstLesson.id}`}>Start learning</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
