"use client"

import { useMemo, useState } from "react"
import { profiles as data, type Profile } from "@/lib/mock-profiles"
import { ProfileCard } from "@/components/profile-card"
import { type Filters, FiltersSidebar } from "@/components/filters-sidebar"

export default function SearchPage() {
  const [filters, setFilters] = useState<Filters | null>(null)

  const results = useMemo(() => {
    let list: Profile[] = data
    if (filters) {
      const { q, minAge, maxAge, religion, location } = filters
      list = list.filter((p) => {
        const qMatch =
          !q || [p.name, p.education, p.profession, p.community].join(" ").toLowerCase().includes(q.toLowerCase())
        const ageMatch = p.age >= minAge && p.age <= maxAge
        const relMatch = !religion || p.religion === religion
        const locMatch = !location || p.location.toLowerCase().includes(location.toLowerCase())
        return qMatch && ageMatch && relMatch && locMatch
      })
    }
    return list
  }, [filters])

  return (
    <div className="container mx-auto px-4 py-8 md:py-10">
      <h1 className="font-serif text-3xl font-semibold">Search Profiles</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-[260px,1fr] gap-6">
        <FiltersSidebar onChange={setFilters} />
        <div>
          <p className="text-sm text-muted-foreground">
            Showing {results.length} result{results.length === 1 ? "" : "s"}
          </p>
          <div className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((p) => (
              <ProfileCard key={p.id} profile={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
