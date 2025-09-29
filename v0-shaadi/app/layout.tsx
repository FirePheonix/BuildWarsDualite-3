import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const Playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Bandhan — Matrimonial",
  description: "Find your perfect match",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${Playfair.variable} antialiased`}>
      <body className={`font-sans`}>
        <div className="min-h-dvh flex flex-col">
          {/* We keep layout lean and import header/footer */}
          <Suspense fallback={<div>Loading...</div>}>
            <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b">
              <div className="container mx-auto px-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="flex h-14 items-center justify-between">
                  <a href="/" className="flex items-center gap-2">
                    <span className="font-serif text-xl font-semibold text-primary">Bandhan</span>
                  </a>
                  <nav className="hidden md:flex items-center gap-6 text-sm">
                    <a className="hover:text-primary" href="/search">
                      Search
                    </a>
                    <a className="hover:text-primary" href="/stories">
                      Stories
                    </a>
                    <a className="hover:text-primary" href="/auth/login">
                      Login
                    </a>
                    <a
                      className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-primary-foreground"
                      href="/auth/signup"
                    >
                      Sign Up
                    </a>
                  </nav>
                  <a
                    className="md:hidden inline-flex items-center justify-center rounded-md bg-primary px-3 py-1.5 text-primary-foreground text-sm"
                    href="/auth/signup"
                  >
                    Join
                  </a>
                </div>
              </div>
            </header>
          </Suspense>

          <main className="flex-1">{children}</main>

          <footer className="border-t bg-secondary/40">
            <div className="container mx-auto px-4 py-8 text-sm">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <p className="text-muted-foreground">© {new Date().getFullYear()} Bandhan. All rights reserved.</p>
                <div className="flex gap-4">
                  <a href="/privacy" className="hover:text-primary">
                    Privacy
                  </a>
                  <a href="/terms" className="hover:text-primary">
                    Terms
                  </a>
                  <a href="/contact" className="hover:text-primary">
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
