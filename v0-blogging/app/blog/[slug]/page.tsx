import { notFound } from "next/navigation"
import Link from "next/link"
import ReactMarkdown from "react-markdown"
import { getPostBySlug } from "@/lib/posts"
import { Badge } from "@/components/ui/badge"

export default function PostDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) return notFound()

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link href="/blog" className="hover:underline">
          Blog
        </Link>
        {" / "}
        <Link href={`/categories/${encodeURIComponent(post.category)}`} className="hover:underline">
          {post.category}
        </Link>
        {" / "}
        <span aria-current="page" className="text-foreground">
          {post.title}
        </span>
      </nav>

      <article>
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">{post.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
            {" · "}
            {post.author}
          </p>
          {post.coverImageUrl ? (
            // decorative
            <img
              src={post.coverImageUrl || "/placeholder.svg"}
              alt=""
              className="mt-6 w-full rounded-lg border object-cover"
            />
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Link key={t} href={`/tags/${encodeURIComponent(t)}`}>
                <Badge variant="secondary">#{t}</Badge>
              </Link>
            ))}
          </div>
        </header>

        <ReactMarkdown className="prose prose-neutral dark:prose-invert">{post.content}</ReactMarkdown>
      </article>
    </main>
  )
}
