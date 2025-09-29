import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { jobs } from "@/data/jobs"
import { JobCard } from "@/components/job-card"

export default function HomePage() {
  const featured = jobs.slice(0, 3)

  return (
    <main className="flex min-h-dvh flex-col">
      <SiteHeader />
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-10">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-balance text-3xl font-semibold leading-tight md:text-5xl">
            Find your next hire or your dream job
          </h1>
          <p className="mt-3 text-pretty text-(--color-muted-foreground) md:text-lg">
            Browse curated roles from top companies. Simple filters, clear details, and no clutter.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link href="/jobs">
              <Button size="lg">Browse Jobs</Button>
            </Link>
            <Link href="/post-job">
              <Button size="lg" variant="secondary">
                Post a Job
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Featured Jobs</h2>
          <Link href="/jobs" className="text-sm font-medium text-(--color-primary) underline underline-offset-4">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {featured.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
