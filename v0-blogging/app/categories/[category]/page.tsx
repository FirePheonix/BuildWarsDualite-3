import { notFound } from "next/navigation"
import { getAllCategories, getAllPosts } from "@/lib/posts"
import { PostList } from "@/components/post-list"

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = decodeURIComponent(params.category)
  const allCategories = getAllCategories()
  if (!allCategories.includes(category)) return notFound()

  const posts = getAllPosts().filter((p) => p.category === category)

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Category: {category}</h1>
      <div className="mt-6">
        <PostList posts={posts} />
      </div>
    </main>
  )
}
