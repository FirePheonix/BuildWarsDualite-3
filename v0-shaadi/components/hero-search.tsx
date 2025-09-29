"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export default function HeroSearch({
  className,
}: {
  className?: string
}) {
  const [query, setQuery] = useState({
    lookingFor: "Bride",
    ageFrom: 25,
    ageTo: 32,
    location: "",
  })

  return (
    <section className={cn("container mx-auto px-4", className)}>
      <div className="grid md:grid-cols-2 items-center gap-8 py-10 md:py-16">
        <div>
          <h1 className="font-serif text-balance text-4xl md:text-5xl font-semibold tracking-tight">
            Find your perfect match with confidence
          </h1>
          <p className="mt-3 text-muted-foreground">Join a trusted community to discover like-minded partners.</p>
          <div className="mt-6 flex gap-3">
            <a
              href="/auth/signup"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-primary-foreground"
            >
              Get Started
            </a>
            <a href="/search" className="inline-flex items-center justify-center rounded-md border px-5 py-2.5">
              Browse Profiles
            </a>
          </div>
        </div>
        <Card className="border-2">
          <CardContent className="p-6">
            <form action="/search" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="col-span-1 sm:col-span-2">
                <Label htmlFor="lookingFor">Looking For</Label>
                <select
                  id="lookingFor"
                  className="mt-2 w-full rounded-md border bg-background px-3 py-2"
                  value={query.lookingFor}
                  onChange={(e) => setQuery((q) => ({ ...q, lookingFor: e.target.value }))}
                  name="lookingFor"
                >
                  <option>Bride</option>
                  <option>Groom</option>
                </select>
              </div>
              <div>
                <Label htmlFor="ageFrom">Age From</Label>
                <Input
                  id="ageFrom"
                  type="number"
                  min={18}
                  className="mt-2"
                  value={query.ageFrom}
                  onChange={(e) => setQuery((q) => ({ ...q, ageFrom: Number(e.target.value) }))}
                  name="ageFrom"
                />
              </div>
              <div>
                <Label htmlFor="ageTo">Age To</Label>
                <Input
                  id="ageTo"
                  type="number"
                  min={18}
                  className="mt-2"
                  value={query.ageTo}
                  onChange={(e) => setQuery((q) => ({ ...q, ageTo: Number(e.target.value) }))}
                  name="ageTo"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="City or State"
                  className="mt-2"
                  value={query.location}
                  onChange={(e) => setQuery((q) => ({ ...q, location: e.target.value }))}
                  name="location"
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" className="w-full">
                  Search Matches
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
