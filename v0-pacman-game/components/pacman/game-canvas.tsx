"use client"

import { useEffect, useImperativeHandle, useMemo, useRef, useState, forwardRef } from "react"

export type Direction = "up" | "down" | "left" | "right"

export type GameCanvasHandle = {
  setDirection: (dir: Direction) => void
}

type Props = {
  runKey: number
  status: "ready" | "running" | "paused" | "won" | "lost"
  onScore: (delta: number) => void
  onLifeLost: () => void
  onWin: () => void
}

// Single small level (walls #, pellets ., empty space ' ', P player, G ghost)
const LEVEL_RAW = [
  "###################",
  "#........#........#",
  "#.###.###.#.###.###",
  "#P#.....G.....#...#",
  "#.###.#.#####.#.#.#",
  "#.....#...#...#.#.#",
  "###.#####.#.###.#.#",
  "#...#.....#.....#.#",
  "#.#.#.#####.###.#.#",
  "#.#.#.......#...#.#",
  "#.#.#######.#.###.#",
  "#.................#",
  "###################",
]

type Vec = { x: number; y: number }
type Tile = "#" | "." | " " | "P" | "G"

const TILE = 24 // px
const SPEED = 6 // tiles per second for player
const GHOST_SPEED = 5 // tiles per second for ghost
const PELLET_SCORE = 10

function useCssColor(varName: string) {
  const [val, setVal] = useState<string>("black")
  useEffect(() => {
    const update = () => {
      const c = getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
      if (c) setVal(c)
    }
    update()
    const mql = window.matchMedia("(prefers-color-scheme: dark)")
    mql.addEventListener?.("change", update)
    window.addEventListener("resize", update)
    return () => {
      mql.removeEventListener?.("change", update)
      window.removeEventListener("resize", update)
    }
  }, [varName])
  return val
}

function isWall(tile: Tile) {
  return tile === "#"
}

function isPellet(tile: Tile) {
  return tile === "."
}

function dirToVec(d: Direction): Vec {
  switch (d) {
    case "up":
      return { x: 0, y: -1 }
    case "down":
      return { x: 0, y: 1 }
    case "left":
      return { x: -1, y: 0 }
    case "right":
      return { x: 1, y: 0 }
  }
}

function equalGrid(a: Vec, b: Vec) {
  return a.x === b.x && a.y === b.y
}

function distance(a: Vec, b: Vec) {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.hypot(dx, dy)
}

const GameCanvas = forwardRef<GameCanvasHandle, Props>(function GameCanvas(
  { runKey, status, onScore, onLifeLost, onWin }: Props,
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Resolve CSS token-mapped colors for the game (exactly 5)
  const colorBG = useCssColor("--color-background")
  const colorWall = useCssColor("--color-primary")
  const colorPellet = useCssColor("--color-foreground")
  const colorPacman = useCssColor("--color-chart-4")
  const colorGhost = useCssColor("--color-destructive")

  // Derived level data
  const level = useMemo(() => {
    const rows = LEVEL_RAW.length
    const cols = LEVEL_RAW[0].length
    let playerStart: Vec | null = null
    let ghostStart: Vec | null = null
    const grid: Tile[][] = []
    for (let y = 0; y < rows; y++) {
      const row: Tile[] = []
      for (let x = 0; x < cols; x++) {
        const ch = LEVEL_RAW[y][x] as Tile
        if (ch === "P") {
          playerStart = { x, y }
          row.push(".") // place pellet under start
        } else if (ch === "G") {
          ghostStart = { x, y }
          row.push(".")
        } else {
          row.push(ch)
        }
      }
      grid.push(row)
    }
    // Fallbacks
    if (!playerStart) playerStart = { x: 1, y: 1 }
    if (!ghostStart) ghostStart = { x: cols - 2, y: 1 }
    return { rows, cols, grid, playerStart, ghostStart }
  }, [])

  // Mutable game state refs (avoid re-renders)
  const playerPos = useRef<Vec>({ ...level.playerStart })
  const playerDir = useRef<Direction>("left")
  const desiredDir = useRef<Direction>("left")
  const ghostPos = useRef<Vec>({ ...level.ghostStart })
  const ghostDir = useRef<Direction>("left")
  const pelletsLeft = useRef<number>(0)
  const gridRef = useRef<Tile[][]>([])

  // Public imperative API
  useImperativeHandle(ref, () => ({
    setDirection(dir: Direction) {
      desiredDir.current = dir
    },
  }))

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k === "arrowup" || k === "w") desiredDir.current = "up"
      else if (k === "arrowdown" || k === "s") desiredDir.current = "down"
      else if (k === "arrowleft" || k === "a") desiredDir.current = "left"
      else if (k === "arrowright" || k === "d") desiredDir.current = "right"
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Reset on runKey
  useEffect(() => {
    // clone grid and count pellets
    const cloned = level.grid.map((r) => r.slice())
    gridRef.current = cloned
    pelletsLeft.current = cloned.reduce((acc, row) => acc + row.filter((t) => t === ".").length, 0)
    playerPos.current = { ...level.playerStart }
    playerDir.current = "left"
    desiredDir.current = "left"
    ghostPos.current = { ...level.ghostStart }
    ghostDir.current = "left"
  }, [level.grid, level.playerStart, level.ghostStart, runKey])

  // Canvas sizing
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
    const w = level.cols * TILE
    const h = level.rows * TILE
    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
  }, [level.cols, level.rows])

  // Helpers
  const tileAt = (v: Vec) => {
    if (v.y < 0 || v.y >= level.rows || v.x < 0 || v.x >= level.cols) return "#"
    return gridRef.current[v.y][v.x]
  }

  const canMove = (v: Vec) => !isWall(tileAt(v))

  // Ghost chooses a random valid direction at intersections, otherwise continues
  function ghostNextDir(pos: Vec, current: Direction): Direction {
    const options: Direction[] = []
    const dirs: Direction[] = ["up", "down", "left", "right"]
    for (const d of dirs) {
      const dv = dirToVec(d)
      const next: Vec = { x: pos.x + dv.x, y: pos.y + dv.y }
      if (canMove(next)) options.push(d)
    }
    // prefer straight if possible, else pick random
    if (options.includes(current)) return current
    if (options.length === 0) return current
    return options[Math.floor(Math.random() * options.length)]
  }

  // Align check: only allow turns at tile centers
  function isAlignedToCenter(p: Vec) {
    return true // since we move tile-by-tile (discrete), always aligned
  }

  // Update loop
  useEffect(() => {
    let anim = 0
    let last = performance.now()

    const step = (now: number) => {
      anim = requestAnimationFrame(step)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (status !== "running") {
        draw()
        return
      }

      // Player: handle turning if possible at tile center
      if (isAlignedToCenter(playerPos.current)) {
        const want = desiredDir.current
        const pv = dirToVec(want)
        const nextTile: Vec = { x: playerPos.current.x + pv.x, y: playerPos.current.y + pv.y }
        if (canMove(nextTile)) {
          playerDir.current = want
        }
      }

      // Move player one tile over time
      {
        const speedTilesPerSec = SPEED
        const prog = speedTilesPerSec * dt
        // Move discretely but allow multiple tiles if dt large (clamped)
        let remaining = prog
        while (remaining > 0) {
          const pv = dirToVec(playerDir.current)
          const nextTile: Vec = { x: playerPos.current.x + pv.x, y: playerPos.current.y + pv.y }
          if (canMove(nextTile)) {
            playerPos.current = nextTile
          }
          remaining -= 1
          // Eat pellet if present
          if (tileAt(playerPos.current) === ".") {
            gridRef.current[playerPos.current.y][playerPos.current.x] = " "
            pelletsLeft.current -= 1
            onScore(PELLET_SCORE)
            if (pelletsLeft.current <= 0) {
              // win
              draw()
              onWin()
              return
            }
          }
          // Stop further moves if next blocked
          const after = { x: playerPos.current.x + pv.x, y: playerPos.current.y + pv.y }
          if (!canMove(after)) break
        }
      }

      // Ghost movement
      {
        const speedTilesPerSec = GHOST_SPEED
        const prog = speedTilesPerSec * dt
        let remaining = prog
        while (remaining > 0) {
          const ndir = ghostNextDir(ghostPos.current, ghostDir.current)
          ghostDir.current = ndir
          const gv = dirToVec(ghostDir.current)
          const nextTile: Vec = { x: ghostPos.current.x + gv.x, y: ghostPos.current.y + gv.y }
          if (canMove(nextTile)) {
            ghostPos.current = nextTile
          } else {
            // try another random direction instantly
            const alt = ghostNextDir(ghostPos.current, ghostDir.current)
            ghostDir.current = alt
          }
          remaining -= 1
        }
      }

      // Collisions
      if (distance(playerPos.current, ghostPos.current) < 0.5) {
        // life lost: reset positions
        onLifeLost()
        playerPos.current = { ...level.playerStart }
        playerDir.current = "left"
        ghostPos.current = { ...level.ghostStart }
        ghostDir.current = "left"
      }

      draw()
    }

    const draw = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const W = level.cols * TILE
      const H = level.rows * TILE

      // background
      ctx.fillStyle = colorBG
      ctx.fillRect(0, 0, W, H)

      // walls
      for (let y = 0; y < level.rows; y++) {
        for (let x = 0; x < level.cols; x++) {
          if (gridRef.current[y][x] === "#") {
            ctx.fillStyle = colorWall
            ctx.fillRect(x * TILE, y * TILE, TILE, TILE)
          }
        }
      }

      // pellets
      ctx.fillStyle = colorPellet
      for (let y = 0; y < level.rows; y++) {
        for (let x = 0; x < level.cols; x++) {
          if (gridRef.current[y][x] === ".") {
            const cx = x * TILE + TILE / 2
            const cy = y * TILE + TILE / 2
            ctx.beginPath()
            ctx.arc(cx, cy, Math.max(2, TILE * 0.12), 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      // player (pacman)
      {
        const cx = playerPos.current.x * TILE + TILE / 2
        const cy = playerPos.current.y * TILE + TILE / 2
        ctx.fillStyle = colorPacman
        // simple mouth animation directionally aligned
        const mouth = Math.PI / 6
        let start = 0
        let end = Math.PI * 2
        switch (playerDir.current) {
          case "right":
            start = mouth
            end = Math.PI * 2 - mouth
            break
          case "left":
            start = Math.PI + mouth
            end = Math.PI - mouth
            break
          case "up":
            start = -Math.PI / 2 + mouth
            end = Math.PI * 1.5 - mouth
            break
          case "down":
            start = Math.PI / 2 + mouth
            end = Math.PI / 2 - mouth
            break
        }
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.arc(cx, cy, TILE * 0.42, start, end, false)
        ctx.closePath()
        ctx.fill()
      }

      // ghost (simple body)
      {
        const cx = ghostPos.current.x * TILE + TILE / 2
        const cy = ghostPos.current.y * TILE + TILE / 2
        ctx.fillStyle = colorGhost
        const r = TILE * 0.42
        ctx.beginPath()
        // half circle top
        ctx.arc(cx, cy, r, Math.PI, 0)
        // wavy bottom
        const steps = 4
        const bottomY = cy + r
        const leftX = cx - r
        const stepW = (r * 2) / steps
        for (let i = 0; i < steps; i++) {
          const sx = leftX + i * stepW
          const mx = sx + stepW / 2
          const ex = sx + stepW
          ctx.quadraticCurveTo(mx, bottomY + (i % 2 === 0 ? 4 : -2), ex, bottomY)
        }
        ctx.closePath()
        ctx.fill()
        // eyes
        ctx.fillStyle = "#fff"
        ctx.beginPath()
        ctx.arc(cx - r / 3, cy - r / 4, r / 5, 0, Math.PI * 2)
        ctx.arc(cx + r / 3, cy - r / 4, r / 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "#1e293b" // dark pupil (small, treated as decorative)
        ctx.beginPath()
        ctx.arc(cx - r / 3, cy - r / 4, r / 10, 0, Math.PI * 2)
        ctx.arc(cx + r / 3, cy - r / 4, r / 10, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    anim = requestAnimationFrame(step)
    return () => cancelAnimationFrame(anim)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    status,
    level.cols,
    level.rows,
    level.playerStart,
    level.ghostStart,
    colorBG,
    colorWall,
    colorPellet,
    colorPacman,
    colorGhost,
  ])

  return (
    <div className="w-full flex flex-col items-center">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Pac-Man game board"
        className="mx-auto block rounded-md border bg-background"
      />
      <p className="sr-only">Pac-Man-like game: collect pellets and avoid the ghost. Use arrow keys or WASD.</p>
    </div>
  )
})

export default GameCanvas
