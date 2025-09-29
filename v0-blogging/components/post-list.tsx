import type { Post } from "@/lib/posts"
import { PostCard } from "./post-card"

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) {
    return <p className="text-muted-foreground">No posts found.</p>
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  )
}
