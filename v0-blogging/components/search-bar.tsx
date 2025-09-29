"use client"
import { useMemo, useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import type { Post } from "@/lib/posts"
import { PostList } from "./post-list"

type Props = {
  allPosts: Post[]
  allTags: string[]
  allCategories: string[]
  initialTag?: string
  initialCategory?: string
}

export function SearchAndFilter({ allPosts, allTags, allCategories, initialTag, initialCategory }: Props) {
  const [q, setQ] = useState("")
  const [tag, setTag] = useState<string | undefined>(initialTag)
  const [category, setCategory] = useState<string | undefined>(initialCategory)

  const filtered = useMemo(() => {
    const qlc = q.trim().toLowerCase()
    return allPosts.filter((p) => {
      const matchesQ =
        !qlc ||
        p.title.toLowerCase().includes(qlc) ||
        p.excerpt.toLowerCase().includes(qlc) ||
        p.content.toLowerCase().includes(qlc)
      const matchesTag = !tag || p.tags.includes(tag)
      const matchesCat = !category || p.category === category
      return matchesQ && matchesTag && matchesCat
    })
  }, [allPosts, q, tag, category])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search posts..."
          className="max-w-md"
          aria-label="Search posts"
        />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Tags:</span>
          <button
            onClick={() => setTag(undefined)}
            className={`text-sm px-2 py-1 rounded-md ${tag === undefined ? "bg-secondary" : "hover:bg-accent"}`}
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`text-sm px-2 py-1 rounded-md ${tag === t ? "bg-secondary" : "hover:bg-accent"}`}
              aria-pressed={tag === t}
            >
              #{t}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Category:</span>
          <button
            onClick={() => setCategory(undefined)}
            className={`text-sm px-2 py-1 rounded-md ${category === undefined ? "bg-secondary" : "hover:bg-accent"}`}
          >
            All
          </button>
          {allCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`text-sm px-2 py-1 rounded-md ${category === c ? "bg-secondary" : "hover:bg-accent"}`}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {tag && <Badge variant="secondary">Tag: {tag}</Badge>}
        {category && <Badge variant="secondary">Category: {category}</Badge>}
        {(tag || category) && (
          <button
            onClick={() => {
              setTag(undefined)
              setCategory(undefined)
            }}
            className="text-sm underline text-muted-foreground hover:text-foreground"
          >
            Clear filters
          </button>
        )}
      </div>

      <PostList posts={filtered} />

      <div className="pt-2 text-sm text-muted-foreground">
        Tip: Explore by{" "}
        <Link href="/blog" className="underline hover:text-foreground">
          all posts
        </Link>
        ,{" "}
        <Link href="/tags/nextjs" className="underline hover:text-foreground">
          a tag
        </Link>{" "}
        or{" "}
        <Link href="/categories/Frontend" className="underline hover:text-foreground">
          a category
        </Link>
        .
      </div>
    </div>
  )
}
