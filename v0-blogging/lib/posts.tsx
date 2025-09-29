export type Post = {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  author: string
  tags: string[]
  category: string
  coverImageUrl?: string
}

export const posts: Post[] = [
  {
    slug: "getting-started-with-next",
    title: "Getting Started with Next.js App Router",
    excerpt: "Learn the fundamentals of the Next.js App Router, including routing, layouts, and server components.",
    content: `
# Getting Started with Next.js App Router

The App Router introduces a new way to build applications in Next.js with powerful **Server Components**.

## Why App Router?
- Co-location of server and client code
- Nested layouts and streaming
- Data fetching without useEffect

### Quick Tips
- Keep layouts minimal and shared
- Pass data from RSCs to client components as props
- Use semantic tokens for consistent theming

Happy building!
    `,
    date: "2025-05-14",
    author: "Alex Doe",
    tags: ["nextjs", "react", "app-router"],
    category: "Frontend",
    coverImageUrl: "/next-js-app-router-cover.jpg",
  },
  {
    slug: "accessible-ui-with-tailwind",
    title: "Accessible UI with Tailwind Tokens",
    excerpt: "Design accessible interfaces using semantic design tokens and Tailwind CSS v4.",
    content: `
# Accessible UI with Tailwind Tokens

Good accessibility starts with consistent color tokens and clear hierarchy.

- Use \`bg-background\` and \`text-foreground\`
- Prefer semantic tokens like \`bg-accent\`, \`text-primary\`
- Maintain sufficient contrast in dark mode

> Tokens keep your UI coherent and maintainable.
    `,
    date: "2025-06-01",
    author: "Jamie Lee",
    tags: ["accessibility", "tailwind", "design"],
    category: "Design",
    coverImageUrl: "/accessible-ui-cover.jpg",
  },
  {
    slug: "markdown-in-react",
    title: "Rendering Markdown in React the Easy Way",
    excerpt: "How to render Markdown safely in React components for rich blog content.",
    content: `
# Rendering Markdown in React

Use \`react-markdown\` to transform plain Markdown into rich HTML.

## Steps
1. Install \`react-markdown\`
2. Pass your Markdown string as children
3. Style elements via Tailwind classes

\`\`\`tsx
<ReactMarkdown className="prose prose-neutral dark:prose-invert">
  {markdown}
</ReactMarkdown>
\`\`\`
    `,
    date: "2025-07-20",
    author: "Riley Park",
    tags: ["markdown", "react"],
    category: "Content",
    coverImageUrl: "/markdown-react-cover.jpg",
  },
]

export function getAllPosts() {
  return posts.slice().sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug)
}

export function getAllTags() {
  const s = new Set<string>()
  posts.forEach((p) => p.tags.forEach((t) => s.add(t)))
  return Array.from(s).sort()
}

export function getAllCategories() {
  const s = new Set<string>()
  posts.forEach((p) => s.add(p.category))
  return Array.from(s).sort()
}
