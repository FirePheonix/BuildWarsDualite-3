import { Header } from "@/components/lms/header"
import { CourseCard } from "@/components/lms/course-card"
import { courses } from "@/lib/mock-data"
import { useProgress } from "@/lib/progress"

export default function CoursesPage() {
  // RSC wrapper -> render client subcomponent to read localStorage
  return (
    <main className="min-h-dvh">
      <Header />
      <section className="px-6 md:px-10 py-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-semibold mb-6">All courses</h1>
          <ClientGrid />
        </div>
      </section>
    </main>
  )
}

function ClientGrid() {
  "use client"
  const { progress } = useProgress()
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} progress={progress[course.id]} />
      ))}
    </div>
  )
}
