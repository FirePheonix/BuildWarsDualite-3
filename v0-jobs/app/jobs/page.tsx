import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { jobs as allJobs } from "@/data/jobs"
import { JobList } from "@/components/job-list"
import { JobFilters, type JobFiltersState, useFilteredJobs } from "@/components/job-filters"
import { Suspense } from "react"

function JobsBrowser() {
  return <JobsBrowserClient />
}
;("use client")
import { useState } from "react"

function JobsBrowserClient() {
  const [filters, setFilters] = useState<JobFiltersState>({ keyword: "", location: "", type: "" })
  const filtered = useFilteredJobs(allJobs, filters)

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Open Roles</h1>
      <p className="mt-1 text-(--color-muted-foreground)">Browse and filter available positions.</p>

      <JobFilters onChange={setFilters} className="mt-6" />
      <div className="mt-6">
        <JobList jobs={filtered} />
      </div>
    </section>
  )
}

export default function JobsPage() {
  return (
    <main className="flex min-h-dvh flex-col">
      <SiteHeader />
      <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-8">Loading jobs…</div>}>
        <JobsBrowser />
      </Suspense>
      <SiteFooter />
    </main>
  )
}
