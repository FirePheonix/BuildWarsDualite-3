"use client"

import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Job } from "@/data/jobs"

export type JobFiltersState = {
  keyword: string
  location: string
  type: string
}

export function useFilteredJobs(allJobs: Job[], filters: JobFiltersState) {
  return useMemo(() => {
    const kw = filters.keyword.trim().toLowerCase()
    const loc = filters.location.trim().toLowerCase()
    const type = filters.type.trim().toLowerCase()

    return allJobs.filter((j) => {
      const inKw =
        !kw ||
        j.title.toLowerCase().includes(kw) ||
        j.company.toLowerCase().includes(kw) ||
        j.tags.some((t) => t.toLowerCase().includes(kw))
      const inLoc = !loc || j.location.toLowerCase().includes(loc)
      const inType = !type || j.type.toLowerCase() === type
      return inKw && inLoc && inType
    })
  }, [allJobs, filters])
}

export function JobFilters({
  onChange,
  initial,
  className,
}: {
  onChange: (state: JobFiltersState) => void
  initial?: Partial<JobFiltersState>
  className?: string
}) {
  const [state, setState] = useState<JobFiltersState>({
    keyword: initial?.keyword || "",
    location: initial?.location || "",
    type: initial?.type || "",
  })

  function update<K extends keyof JobFiltersState>(key: K, value: JobFiltersState[K]) {
    const next = { ...state, [key]: value }
    setState(next)
    onChange(next)
  }

  function reset() {
    const next = { keyword: "", location: "", type: "" }
    setState(next)
    onChange(next)
  }

  return (
    <form
      className={cn(
        "grid grid-cols-1 gap-3 rounded-lg border border-(--color-border) bg-(--color-card) p-3 md:grid-cols-4",
        className,
      )}
      role="search"
      aria-label="Filter jobs"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="keyword" className="text-sm">
          Keyword
        </label>
        <Input
          id="keyword"
          placeholder="e.g. React, Designer"
          value={state.keyword}
          onChange={(e) => update("keyword", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="location" className="text-sm">
          Location
        </label>
        <Input
          id="location"
          placeholder="e.g. Remote, NYC"
          value={state.location}
          onChange={(e) => update("location", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="type" className="text-sm">
          Job Type
        </label>
        <select
          id="type"
          className="rounded-md border border-(--color-input) bg-(--color-background) px-3 py-2 text-sm"
          value={state.type}
          onChange={(e) => update("type", e.target.value)}
        >
          <option value="">Any</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

      <div className="flex items-end gap-2">
        <Button type="button" className="w-full" onClick={reset} variant="secondary">
          Reset
        </Button>
      </div>
    </form>
  )
}
