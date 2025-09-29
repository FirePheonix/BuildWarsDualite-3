import { getAllCategories, getAllPosts, getAllTags } from "@/lib/posts"
import { SearchAndFilter } from "@/components/search-bar"

export default function BlogIndexPage() {
  const allPosts = getAllPosts()
  const tags = getAllTags()
  const categories = getAllCategories()

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">All Posts</h1>
      <p className="text-muted-foreground">Search and filter posts by tag or category.</p>
      <div className="mt-6">
        <SearchAndFilter allPosts={allPosts} allTags={tags} allCategories={categories} />
      </div>
    </main>
  )
}
