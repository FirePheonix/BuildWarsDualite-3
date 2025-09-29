"use client"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Props = {
  tags: string[]
  active: string[]
  onToggle: (tag: string) => void
}

export function TagFilter({ tags, active, onToggle }: Props) {
  if (!tags.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        const selected = active.includes(tag)
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={cn("rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
            aria-pressed={selected}
          >
            <Badge
              variant={selected ? "default" : "secondary"}
              className={cn(
                "px-3 py-1 text-xs",
                selected ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
              )}
            >
              #{tag}
            </Badge>
          </button>
        )
      })}
    </div>
  )
}
