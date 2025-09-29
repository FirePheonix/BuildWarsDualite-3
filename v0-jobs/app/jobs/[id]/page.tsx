import { notFound } from "next/navigation"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { jobs } from "@/data/jobs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id)
  if (!job) return notFound()

  return (
    <main className="flex min-h-dvh flex-col">
      <SiteHeader />
      <article className="mx-auto w-full max-w-3xl px-4 py-8">
        <header className="flex items-start gap-4">
          <img
            src={job.logoUrl || "/placeholder.svg?height=56&width=56&query=Company%20Logo"}
            alt={`${job.company} logo`}
            className="h-14 w-14 rounded-md"
          />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold">{job.title}</h1>
            <p className="text-(--color-muted-foreground)">
              {job.company} • {job.location} • {job.type}
            </p>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {job.tags.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>

        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold">About the role</h2>
          <p className="text-pretty leading-relaxed">{job.description}</p>
          <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-4 text-sm text-(--color-muted-foreground)">
            <div>
              <strong className="text-(--color-foreground)">Compensation:</strong> {job.salary}
            </div>
            <div>
              <strong className="text-(--color-foreground)">Posted:</strong>{" "}
              {new Date(job.postedAt).toLocaleDateString()}
            </div>
          </div>
        </section>

        <div className="mt-8 flex items-center gap-3">
          <Button>Apply (Mock)</Button>
          <Link href="/jobs" className="text-sm text-(--color-primary) underline underline-offset-4">
            Back to jobs
          </Link>
        </div>
      </article>
      <SiteFooter />
    </main>
  )
}
