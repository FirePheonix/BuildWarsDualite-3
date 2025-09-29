"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getCourseById } from "@/lib/mock-data"
import { LessonNavRail } from "@/components/lms/lesson-nav"
import { useProgress } from "@/lib/progress"
import { QuizRunner } from "@/components/lms/quiz-runner"
import { ProgressBar } from "@/components/lms/progress-bar"

export default function LessonViewerPage() {
  const params = useParams<{ courseId: string; lessonId: string }>()
  const router = useRouter()
  const { progress, toggleLessonComplete } = useProgress()

  const course = getCourseById(params.courseId)
  if (!course) return <div className="p-8">Course not found.</div>

  const idx = course.lessons.findIndex((l) => l.id === params.lessonId)
  const lesson = course.lessons[idx]
  if (!lesson) return <div className="p-8">Lesson not found.</div>

  const prev = course.lessons[idx - 1]
  const next = course.lessons[idx + 1]
  const completed = !!progress[course.id]?.completed[lesson.id]

  const onMark = () => {
    toggleLessonComplete(course.id, lesson.id)
  }

  const total = course.lessons.length
  const done = Object.values(progress[course.id]?.completed ?? {}).filter(Boolean).length

  return (
    <main className="min-h-dvh">
      <div className="border-b bg-card/40 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-14 flex items-center justify-between">
          <Link href="/" className="font-medium">
            StudyFlow
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href={`/courses/${course.id}`}>Course</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </div>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-6 md:px-10 py-6 grid gap-8 lg:grid-cols-[280px,1fr]">
        <LessonNavRail course={course} activeId={lesson.id} />

        <article className="space-y-6">
          <header className="space-y-2">
            <h1 className="text-2xl font-semibold">{lesson.title}</h1>
            <ProgressBar value={(done / total) * 100} />
          </header>

          <div className="prose prose-invert max-w-none">
            <p>{lesson.content}</p>
          </div>

          {lesson.quiz && (
            <div className="rounded-lg border bg-muted/30 p-4">
              <QuizRunner courseId={course.id} lessonId={lesson.id} quiz={lesson.quiz} />
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            {prev ? (
              <Button variant="secondary" onClick={() => router.push(`/learn/${course.id}/${prev.id}`)}>
                Prev
              </Button>
            ) : (
              <Button variant="secondary" disabled>
                Prev
              </Button>
            )}
            {next ? (
              <Button onClick={() => router.push(`/learn/${course.id}/${next.id}`)}>Next</Button>
            ) : (
              <Button disabled>Next</Button>
            )}
            <Button variant={completed ? "secondary" : "default"} onClick={onMark}>
              {completed ? "Mark incomplete" : "Mark complete"}
            </Button>
          </div>
        </article>
      </section>
    </main>
  )
}
