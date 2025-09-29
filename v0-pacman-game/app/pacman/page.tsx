import PacmanGame from "@/components/pacman/pacman-game"

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col items-center px-4 py-6 md:py-10">
      <header className="w-full max-w-3xl mb-4 md:mb-6">
        <h1 className="text-balance text-2xl md:text-3xl font-semibold">Pac-Man (Single Level)</h1>
        <p className="text-sm md:text-base text-muted-foreground mt-2">
          Use arrow keys or WASD to move. Collect all pellets to win. Avoid the ghost!
        </p>
      </header>

      <section aria-label="Pac-Man game area" className="w-full max-w-3xl rounded-lg border bg-card p-3 md:p-4">
        <PacmanGame />
      </section>
    </main>
  )
}
