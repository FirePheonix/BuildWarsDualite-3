import Link from "next/link"
import { getAllPosts, getAllCategories, getAllTags } from "@/lib/posts"
import { PostList } from "@/components/post-list"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const latest = getAllPosts().slice(0, 6)
  const tags = getAllTags()
  const categories = getAllCategories()

  return (
    <main>
      <section className="border-b">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
            A minimal, accessible blog frontend.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Built with semantic tokens, Tailwind v4, and the Next.js App Router—no database required.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button asChild>
              <Link href="/blog">Browse Posts</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/about">About</Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            <span className="text-muted-foreground">Popular:</span>
            {categories.slice(0, 3).map((c) => (
              <Link
                key={c}
                href={`/categories/${encodeURIComponent(c)}`}
                className="px-2 py-1 rounded-md bg-secondary hover:bg-accent"
              >
                {c}
              </Link>
            ))}
            {tags.slice(0, 4).map((t) => (
              <Link
                key={t}
                href={`/tags/${encodeURIComponent(t)}`}
                className="px-2 py-1 rounded-md bg-secondary hover:bg-accent"
              >
                #{t}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h2 className="text-2xl font-semibold tracking-tight">Latest Posts</h2>
          <p className="text-sm text-muted-foreground">Fresh reads from our static collection.</p>
          <div className="mt-6">
            <PostList posts={latest} />
          </div>
        </div>
      </section>
    </main>
  )
}
