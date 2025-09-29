"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import type { Bookmark } from "@/lib/types"

type Props = {
  onSubmit: (data: Omit<Bookmark, "id" | "createdAt">) => void
}

export function AddBookmarkDialog({ onSubmit }: Props) {
  const [open, setOpen] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [url, setUrl] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [tags, setTags] = React.useState("")
  const [collection, setCollection] = React.useState("")

  const handleSubmit = () => {
    if (!title || !url) return
    onSubmit({
      title,
      url,
      description: description || undefined,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      favorite: false,
      collection: collection || undefined,
    })
    setOpen(false)
    setTitle("")
    setUrl("")
    setDescription("")
    setTags("")
    setCollection("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Bookmark
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Add a bookmark</DialogTitle>
          <DialogDescription>Save a link with optional description, tags, and collection.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="url">URL</Label>
            <Input id="url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="react, ui, performance"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="collection">Collection</Label>
            <Input
              id="collection"
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              placeholder="Inspiration"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
