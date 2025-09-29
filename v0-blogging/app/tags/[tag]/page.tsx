import { notFound } from "next/navigation"
import { getAllPosts, getAllTags } from "@/lib/posts"
import { PostList } from "@/components/post-list"

export default function TagPage({ params }: { params: { tag: string } }) {
  const tag = decodeURIComponent(params.tag)
  const allTags = getAllTags()
  if (!allTags.includes(tag)) return notFound()

  const posts = getAllPosts().filter((p) => p.tags.includes(tag))

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Tag: #{tag}</h1>
      <div className="mt-6">
        <PostList posts={posts} />
      </div>
    </main>
  )
}
