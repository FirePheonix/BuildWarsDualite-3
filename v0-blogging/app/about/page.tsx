export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">About This Blog</h1>
      <p className="mt-3 text-pretty text-muted-foreground leading-relaxed">
        This is a frontend-only demo blog built with the Next.js App Router and Tailwind CSS. It uses static data and
        focuses on accessibility, theming via semantic tokens, and clean component structure. You can extend it by
        wiring an API or database later without changing the UI.
      </p>
    </main>
  )
}
