import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Job } from "@/data/jobs"

export function JobCard({ job }: { job: Job }) {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center gap-3">
        <img
          src={job.logoUrl || "/placeholder.svg?height=40&width=40&query=Company%20Logo"}
          alt={`${job.company} logo`}
          className="h-10 w-10 rounded-md"
        />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">{job.title}</h3>
          <p className="truncate text-sm text-(--color-muted-foreground)">{job.company}</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-(--color-muted-foreground)">
          <span>{job.location}</span>
          <span aria-hidden="true">•</span>
          <span>{job.type}</span>
          <span aria-hidden="true">•</span>
          <span>{job.salary}</span>
        </div>
        <div className="line-clamp-3 text-sm">{job.description}</div>
        <div className="flex flex-wrap gap-2">
          {job.tags.slice(0, 3).map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
        <div className="mt-1">
          <Link
            href={`/jobs/${job.id}`}
            className="text-sm font-medium text-(--color-primary) underline underline-offset-4"
            aria-label={`View details for ${job.title} at ${job.company}`}
          >
            View details
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
