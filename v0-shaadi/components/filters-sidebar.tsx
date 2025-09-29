"use client"

import { useState, useMemo } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export type Filters = {
  q: string
  minAge: number
  maxAge: number
  religion: string
  location: string
}

export function FiltersSidebar({
  onChange,
  className,
}: {
  onChange: (f: Filters) => void
  className?: string
}) {
  const [filters, setFilters] = useState<Filters>({
    q: "",
    minAge: 24,
    maxAge: 34,
    religion: "",
    location: "",
  })

  useMemo(() => onChange(filters), [filters, onChange])

  return (
    <aside className={className}>
      <div className="rounded-lg border p-4 space-y-4 bg-card">
        <div>
          <Label htmlFor="q">Keyword</Label>
          <Input
            id="q"
            className="mt-2"
            value={filters.q}
            onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
            placeholder="Name, education, profession"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="minAge">Min Age</Label>
            <Input
              id="minAge"
              type="number"
              min={18}
              className="mt-2"
              value={filters.minAge}
              onChange={(e) => setFilters((f) => ({ ...f, minAge: Number(e.target.value) }))}
            />
          </div>
          <div>
            <Label htmlFor="maxAge">Max Age</Label>
            <Input
              id="maxAge"
              type="number"
              min={18}
              className="mt-2"
              value={filters.maxAge}
              onChange={(e) => setFilters((f) => ({ ...f, maxAge: Number(e.target.value) }))}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="religion">Religion</Label>
          <select
            id="religion"
            className="mt-2 w-full rounded-md border bg-background px-3 py-2"
            value={filters.religion}
            onChange={(e) => setFilters((f) => ({ ...f, religion: e.target.value }))}
          >
            <option value="">Any</option>
            <option>Hindu</option>
            <option>Muslim</option>
            <option>Sikh</option>
            <option>Jain</option>
          </select>
        </div>

        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            className="mt-2"
            value={filters.location}
            onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
            placeholder="City or State"
          />
        </div>

        <Button className="w-full" onClick={() => onChange(filters)} type="button">
          Apply Filters
        </Button>
      </div>
    </aside>
  )
}
