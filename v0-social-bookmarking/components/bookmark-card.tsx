"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Star, Trash2, Link2 } from "lucide-react"
import type { Bookmark } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  item: Bookmark
  onToggleFavorite: (id: string) => void
  onRemove: (id: string) => void
}

export function BookmarkCard({ item, onToggleFavorite, onRemove }: Props) {
  return (
    <Card className="group overflow-hidden transition-colors">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-balance text-base font-semibold">
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:underline"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Link2 className="h-3.5 w-3.5" aria-hidden />
              </span>
              {item.title}
            </a>
          </CardTitle>
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              aria-label={item.favorite ? "Unfavorite" : "Favorite"}
              onClick={() => onToggleFavorite(item.id)}
            >
              <Star
                className={cn(
                  "h-5 w-5 transition-colors",
                  item.favorite ? "fill-primary text-primary" : "text-muted-foreground",
                )}
              />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Open link" asChild>
              <a href={item.url} target="_blank" rel="noreferrer">
                <ExternalLink className="h-5 w-5" />
              </a>
            </Button>
            <Button size="icon" variant="ghost" aria-label="Delete bookmark" onClick={() => onRemove(item.id)}>
              <Trash2 className="h-5 w-5 text-destructive" />
            </Button>
          </div>
        </div>
        {item.description ? <p className="text-sm text-muted-foreground">{item.description}</p> : null}
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <Badge key={t} variant="secondary" className="text-xs">
            #{t}
          </Badge>
        ))}
        {item.collection ? (
          <Badge variant="outline" className="text-xs">
            {item.collection}
          </Badge>
        ) : null}
      </CardContent>
    </Card>
  )
}
