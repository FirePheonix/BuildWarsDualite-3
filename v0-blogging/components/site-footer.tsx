export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted-foreground flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p className="text-pretty">© {new Date().getFullYear()} BlogKit. All rights reserved.</p>
        <p className="text-pretty">Built with semantic tokens, accessible UI, and the Next.js App Router.</p>
      </div>
    </footer>
  )
}
