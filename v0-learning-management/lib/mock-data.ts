export type Quiz = {
  question: string
  options: { id: string; label: string }[]
  correctId: string
}

export type Lesson = {
  id: string
  title: string
  content: string
  quiz?: Quiz
}

export type Course = {
  id: string
  title: string
  description: string
  outcomes: string[]
  lessons: Lesson[]
}

export const courses: Course[] = [
  {
    id: "react-fundamentals",
    title: "React Fundamentals",
    description: "Learn the core concepts of React, including components, props, state, and effects.",
    outcomes: ["Build components", "Manage state", "Compose UIs"],
    lessons: [
      {
        id: "intro",
        title: "Introduction to React",
        content:
          "React is a library for building user interfaces. In this lesson we cover what React is and why it’s useful.",
      },
      {
        id: "jsx",
        title: "JSX & Rendering",
        content: "JSX lets you describe UI with a JavaScript syntax. Rendering turns JSX into UI.",
        quiz: {
          question: "JSX compiles to calls of which function?",
          options: [
            { id: "a", label: "createElement" },
            { id: "b", label: "renderJSX" },
            { id: "c", label: "compose" },
            { id: "d", label: "h1" },
          ],
          correctId: "a",
        },
      },
      {
        id: "state",
        title: "State & Events",
        content: "State lets components remember information. Events let users interact with your app.",
      },
      {
        id: "props",
        title: "Props & Composition",
        content: "Props pass data to children. Composition lets you combine components to build complex UIs.",
      },
    ],
  },
  {
    id: "typescript-essentials",
    title: "TypeScript Essentials",
    description: "A gentle intro to TypeScript types, narrowing, and generics for React apps.",
    outcomes: ["Type safety", "Narrowing", "Generics"],
    lessons: [
      { id: "ts-intro", title: "What is TypeScript?", content: "TypeScript adds types to JavaScript." },
      { id: "basics", title: "Basic Types", content: "string, number, boolean, array, object." },
      { id: "narrow", title: "Type Narrowing", content: "Narrow types with conditionals and in operators." },
      { id: "generics", title: "Generics", content: "Generics let you write reusable typed functions." },
    ],
  },
  {
    id: "web-accessibility",
    title: "Web Accessibility",
    description: "Make the web usable for everyone by following WCAG guidelines and ARIA best practices.",
    outcomes: ["Contrast", "Semantics", "Keyboard support"],
    lessons: [
      { id: "a11y-intro", title: "Why accessibility matters", content: "Accessibility benefits everyone." },
      { id: "semantics", title: "Semantic HTML", content: "Use headings, landmarks, and alt text wisely." },
      { id: "keyboard", title: "Keyboard Navigation", content: "Ensure all controls are keyboard reachable." },
      { id: "testing", title: "Testing & Tooling", content: "Use Axe, Lighthouse, and screen readers." },
    ],
  },
]

export function getCourseById(id: string) {
  return courses.find((c) => c.id === id)
}
