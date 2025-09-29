import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-(--color-border)">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-(--color-muted-foreground) md:flex-row">
        <p className="text-center md:text-left">
          {"© "}
          {new Date().getFullYear()} HireBoard. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/#" className="hover:underline">
            Privacy
          </Link>
          <Link href="/#" className="hover:underline">
            Terms
          </Link>
          <Link href="/#" className="hover:underline">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
