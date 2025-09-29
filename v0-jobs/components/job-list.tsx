import type { Job } from "@/data/jobs"
import { JobCard } from "./job-card"

export function JobList({ jobs }: { jobs: Job[] }) {
  if (!jobs.length) {
    return (
      <div
        className="rounded-lg border border-(--color-border) bg-(--color-card) p-8 text-center text-sm text-(--color-muted-foreground)"
        role="status"
        aria-live="polite"
      >
        No jobs match your filters. Try adjusting your search.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
