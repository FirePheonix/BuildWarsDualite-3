"use client"

import useSWR from "swr"
import { nanoid } from "nanoid"
import type { Bookmark } from "@/lib/types"
import { DEMO_BOOKMARKS } from "@/lib/demo-data"

const STORAGE_KEY = "markr.bookmarks.v1"

function load(): Bookmark[] {
  if (typeof window === "undefined") return DEMO_BOOKMARKS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEMO_BOOKMARKS
    const parsed = JSON.parse(raw) as Bookmark[]
    return Array.isArray(parsed) ? parsed : DEMO_BOOKMARKS
  } catch {
    return DEMO_BOOKMARKS
  }
}

function save(items: Bookmark[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function useBookmarks() {
  const { data, mutate } = useSWR<Bookmark[]>(STORAGE_KEY, async () => load(), {
    fallbackData: DEMO_BOOKMARKS,
    revalidateOnFocus: false,
  })

  const add = (input: Omit<Bookmark, "id" | "createdAt">) => {
    const next: Bookmark = { ...input, id: nanoid(), createdAt: new Date().toISOString() }
    const updated = [next, ...(data ?? [])]
    save(updated)
    mutate(updated, { revalidate: false })
  }

  const remove = (id: string) => {
    const updated = (data ?? []).filter((b) => b.id !== id)
    save(updated)
    mutate(updated, { revalidate: false })
  }

  const toggleFavorite = (id: string) => {
    const updated = (data ?? []).map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b))
    save(updated)
    mutate(updated, { revalidate: false })
  }

  const update = (id: string, patch: Partial<Bookmark>) => {
    const updated = (data ?? []).map((b) => (b.id === id ? { ...b, ...patch } : b))
    save(updated)
    mutate(updated, { revalidate: false })
  }

  return {
    bookmarks: data ?? [],
    add,
    remove,
    update,
    toggleFavorite,
  }
}
