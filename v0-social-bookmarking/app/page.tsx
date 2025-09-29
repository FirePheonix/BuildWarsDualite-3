"use client"

import * as React from "react"
import { useBookmarks } from "@/hooks/use-bookmarks"
import { BookmarkCard } from "@/components/bookmark-card"
import { SearchInput } from "@/components/search-input"
import { TagFilter } from "@/components/tag-filter"
import { AddBookmarkDialog } from "@/components/add-bookmark-dialog"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Separator } from "@/components/ui/separator"

export default function Page() {
  const { bookmarks, add, remove, toggleFavorite } = useBookmarks()
  const [query, setQuery] = React.useState("")
  const [activeTags, setActiveTags] = React.useState<string[]>([])
  const [view, setView] = React.useState<"all" | "favorites">("all")

  const allTags = React.useMemo(() => {
    const set = new Set<string>()
    bookmarks.forEach((b) => b.tags.forEach((t) => set.add(t)))
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [bookmarks])

  const filtered = React.useMemo(() => {
    return bookmarks.filter((b) => {
      const matchesQuery =
        !query ||
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.url.toLowerCase().includes(query.toLowerCase()) ||
        b.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      const matchesTags = activeTags.length === 0 || activeTags.every((t) => b.tags.includes(t))
      const matchesView = view === "all" || b.favorite
      return matchesQuery && matchesTags && matchesView
    })
  }, [bookmarks, query, activeTags, view])

  const toggleTag = (tag: string) => {
    setActiveTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <header className="mb-8 flex flex-col gap-4 md:items-center md:justify-between md:flex-row">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-balance">Markr</h1>
          <p className="text-sm text-muted-foreground text-pretty">Save, search, and organize your favorite links.</p>
        </div>
        <div className="flex items-center gap-3">
          <ToggleGroup
            type="single"
            value={view}
            onValueChange={(v) => v && setView(v as any)}
            aria-label="View filter"
          >
            <ToggleGroupItem value="all" aria-label="All bookmarks">
              All
            </ToggleGroupItem>
            <ToggleGroupItem value="favorites" aria-label="Favorites">
              Favorites
            </ToggleGroupItem>
          </ToggleGroup>
          <AddBookmarkDialog onSubmit={add} />
        </div>
      </header>

      <section className="mb-6 flex flex-col gap-4">
        <SearchInput value={query} onChange={setQuery} />
        <div className="flex items-center justify-between gap-4">
          <TagFilter tags={allTags} active={activeTags} onToggle={toggleTag} />
          {activeTags.length > 0 ? (
            <Button variant="ghost" onClick={() => setActiveTags([])} aria-label="Clear tag filters">
              Clear
            </Button>
          ) : null}
        </div>
      </section>

      <Separator className="my-6" />

      <section aria-live="polite">
        {filtered.length === 0 ? (
          <p className="text-muted-foreground">No bookmarks match your filters.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((b) => (
              <BookmarkCard key={b.id} item={b} onToggleFavorite={toggleFavorite} onRemove={remove} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
