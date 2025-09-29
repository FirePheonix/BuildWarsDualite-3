"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { useToast } from "@/hooks/use-toast"

export default function PostJobPage() {
  const { toast } = useToast()
  const router = useRouter()

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    salary: "",
    tags: "",
    description: "",
  })

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((s) => ({ ...s, [key]: value }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Mock submission
    toast({
      title: "Job posted (mock)",
      description: "This is a frontend-only demo. No data was saved.",
    })
    // Simulate redirect to jobs
    setTimeout(() => router.push("/jobs"), 800)
  }

  return (
    <main className="flex min-h-dvh flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-2xl px-4 py-8">
        <h1 className="text-2xl font-semibold">Post a Job</h1>
        <p className="mt-1 text-(--color-muted-foreground)">
          Frontend-only demo. Fill out the form and submit to see a confirmation.
        </p>

        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="title" className="text-sm">
              Job Title
            </label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Senior Frontend Engineer"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="company" className="text-sm">
              Company
            </label>
            <Input
              id="company"
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              placeholder="Your company name"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="location" className="text-sm">
                Location
              </label>
              <Input
                id="location"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Remote, NYC"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="type" className="text-sm">
                Type
              </label>
              <select
                id="type"
                className="rounded-md border border-(--color-input) bg-(--color-background) px-3 py-2 text-sm"
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
                <option>Remote</option>
                <option>Hybrid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="salary" className="text-sm">
                Salary Range
              </label>
              <Input
                id="salary"
                value={form.salary}
                onChange={(e) => update("salary", e.target.value)}
                placeholder="$120k–$150k"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="tags" className="text-sm">
                Tags (comma separated)
              </label>
              <Input
                id="tags"
                value={form.tags}
                onChange={(e) => update("tags", e.target.value)}
                placeholder="React, TypeScript, Design"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="description" className="text-sm">
              Description
            </label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe the role, responsibilities, and requirements…"
              rows={6}
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button type="submit">Submit</Button>
          </div>
        </form>
      </section>
      <SiteFooter />
    </main>
  )
}
