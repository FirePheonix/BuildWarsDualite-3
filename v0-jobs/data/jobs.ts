export type Job = {
  id: string
  title: string
  company: string
  location: string
  type: "Full-time" | "Part-time" | "Contract" | "Internship" | "Remote"
  salary: string
  postedAt: string // ISO date
  description: string
  tags: string[]
  logoUrl?: string
}

export const jobs: Job[] = [
  {
    id: "frontend-engineer-1",
    title: "Frontend Engineer",
    company: "Acme Inc.",
    location: "Remote",
    type: "Full-time",
    salary: "$120k–$150k",
    postedAt: "2025-09-15",
    description:
      "Work on our customer-facing web app using React and TypeScript. Collaborate with designers to ship delightful experiences.",
    tags: ["React", "TypeScript", "Tailwind", "Accessibility"],
    logoUrl: "/generic-company-logo.png",
  },
  {
    id: "product-designer-1",
    title: "Product Designer",
    company: "Nimbus Labs",
    location: "San Francisco, CA",
    type: "Hybrid",
    salary: "$140k–$170k",
    postedAt: "2025-09-20",
    description: "Own end-to-end product design from research to polished UI. Partner closely with PMs and engineers.",
    tags: ["Figma", "Prototyping", "User Research"],
    logoUrl: "/nimbus-logo.jpg",
  },
  {
    id: "backend-engineer-1",
    title: "Backend Engineer",
    company: "Orbital Systems",
    location: "New York, NY",
    type: "Full-time",
    salary: "$140k–$180k",
    postedAt: "2025-09-10",
    description: "Build APIs and services for our platform. Improve performance and reliability across the stack.",
    tags: ["Node.js", "PostgreSQL", "API Design"],
    logoUrl: "/orbital-logo.jpg",
  },
  {
    id: "data-analyst-1",
    title: "Data Analyst",
    company: "Insightful",
    location: "Austin, TX",
    type: "Hybrid",
    salary: "$100k–$130k",
    postedAt: "2025-09-05",
    description: "Analyze product and business data to uncover insights. Create dashboards and communicate findings.",
    tags: ["SQL", "Python", "Dashboards"],
    logoUrl: "/insightful-logo.jpg",
  },
]
