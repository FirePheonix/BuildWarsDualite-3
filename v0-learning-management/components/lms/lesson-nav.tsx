"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import type { Course } from "@/lib/mock-data"
import { useProgress } from "@/lib/progress"

export function LessonList({ course }: { course: Course }) {
  const { progress } = useProgress()
  const completed = progress[course.id]?.completed ?? {}
  return (
    <ul className="divide-y divide-border">
      {course.lessons.map((l, i) => {
        const done = completed[l.id]
        return (
          <li key={l.id} className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground tabular-nums w-8">{String(i + 1).padStart(2, "0")}</span>
              <span className={cn("text-sm", done && "line-through opacity-70")}>{l.title}</span>
            </div>
            <Link className="text-sm underline underline-offset-4" href={`/learn/${course.id}/${l.id}`}>
              Open
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function LessonNavRail({
  course,
  activeId,
}: {
  course: Course
  activeId?: string
}) {
  const { progress } = useProgress()
  const completed = progress[course.id]?.completed ?? {}
  return (
    <nav className="rounded-lg border bg-muted/30">
      <div className="px-4 py-3 border-b">
        <p className="text-sm font-medium">{course.title}</p>
        <p className="text-xs text-muted-foreground">{course.lessons.length} lessons</p>
      </div>
      <ul className="max-h-[70vh] overflow-auto">
        {course.lessons.map((l, i) => {
          const isActive = l.id === activeId
          const done = completed[l.id]
          return (
            <li key={l.id}>
              <Link
                href={`/learn/${course.id}/${l.id}`}
                className={cn("flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted/40", isActive && "bg-muted/40")}
              >
                <span className="text-xs tabular-nums w-8 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className={cn(done && "line-through opacity-70")}>{l.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
