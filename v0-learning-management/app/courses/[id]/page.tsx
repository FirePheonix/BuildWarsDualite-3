import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/lms/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getCourseById } from "@/lib/mock-data"
import { LessonList } from "@/components/lms/lesson-nav"

export default function CourseDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const course = getCourseById(params.id)
  if (!course) return notFound()

  const firstLesson = course.lessons[0]

  return (
    <main className="min-h-dvh">
      <Header />
      <section className="px-6 md:px-10 py-10">
        <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[1fr,340px]">
          <div className="space-y-6">
            <h1 className="text-3xl font-semibold">{course.title}</h1>
            <p className="text-muted-foreground">{course.description}</p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href={`/learn/${course.id}/${firstLesson.id}`}>Start course</Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/courses">Back to catalog</Link>
              </Button>
            </div>
            <Card className="bg-card/60">
              <CardContent className="p-0">
                <LessonList course={course} />
              </CardContent>
            </Card>
          </div>
          <aside className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-4">
              <h2 className="font-medium">What you’ll learn</h2>
              <ul className="mt-2 text-sm text-muted-foreground grid gap-1">
                {course.outcomes.map((o, i) => (
                  <li key={i}>• {o}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border bg-muted/30 p-4">
              <h2 className="font-medium">Includes</h2>
              <ul className="mt-2 text-sm text-muted-foreground grid gap-1">
                <li>• {course.lessons.length} lessons</li>
                <li>• Quizzes</li>
                <li>• Local progress tracking</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
