import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Post } from "@/lib/posts"

export function PostCard({ post }: { post: Post }) {
  return (
    <Card className="overflow-hidden">
      {post.coverImageUrl ? (
        // decorative image; alt empty to avoid repetition with title below
        <img src={post.coverImageUrl || "/placeholder.svg"} alt="" className="h-44 w-full object-cover" />
      ) : null}
      <CardHeader className="pb-2">
        <CardTitle className="text-balance">
          <Link href={`/blog/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </CardTitle>
        <div className="text-xs text-muted-foreground">
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
          {" · "}
          <span>{post.author}</span>
          {" · "}
          <Link href={`/categories/${encodeURIComponent(post.category)}`} className="hover:underline">
            {post.category}
          </Link>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-pretty text-muted-foreground">{post.excerpt}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <Link key={t} href={`/tags/${encodeURIComponent(t)}`} aria-label={`View tag ${t}`}>
              <Badge variant="secondary">#{t}</Badge>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
