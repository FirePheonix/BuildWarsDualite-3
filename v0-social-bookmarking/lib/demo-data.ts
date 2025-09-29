import type { Bookmark } from "./types"

export const DEMO_BOOKMARKS: Bookmark[] = [
  {
    id: "1",
    title: "Vercel Templates",
    url: "https://vercel.com/templates",
    description: "Jumpstart projects with high-quality Next.js starters.",
    tags: ["nextjs", "templates", "vercel"],
    favorite: true,
    createdAt: new Date().toISOString(),
    collection: "Inspiration",
  },
  {
    id: "2",
    title: "Brittany Chiang — Portfolio",
    url: "https://brittanychiang.com",
    description: "Beautiful, accessible portfolio design and content.",
    tags: ["design", "portfolio", "accessibility"],
    createdAt: new Date().toISOString(),
    collection: "Inspiration",
  },
  {
    id: "3",
    title: "Recharts",
    url: "https://recharts.org",
    description: "Compositional charting library built on React components.",
    tags: ["react", "charts"],
    createdAt: new Date().toISOString(),
    collection: "Libraries",
  },
]
