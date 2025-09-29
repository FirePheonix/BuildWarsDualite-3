"use client"

import type React from "react"

import { useRef, useState, useCallback } from "react"
import GameCanvas, { type GameCanvasHandle, type Direction } from "./game-canvas"
import GameHUD from "./game-hud"

export default function PacmanGame() {
  const canvasRef = useRef<GameCanvasHandle | null>(null)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [status, setStatus] = useState<"ready" | "running" | "paused" | "won" | "lost">("ready")
  const [runKey, setRunKey] = useState(0) // reset key

  const handleDirection = useCallback((dir: Direction) => {
    canvasRef.current?.setDirection(dir)
  }, [])

  const handleStart = useCallback(() => {
    if (status === "ready" || status === "lost" || status === "won") {
      setScore(0)
      setLives(3)
      setStatus("running")
      setRunKey((k) => k + 1) // triggers full reset on canvas
    } else if (status === "paused") {
      setStatus("running")
    }
  }, [status])

  const handlePauseResume = useCallback(() => {
    setStatus((s) => (s === "running" ? "paused" : s === "paused" ? "running" : s))
  }, [])

  const handleLifeLost = useCallback(() => {
    setLives((l) => {
      const next = l - 1
      if (next <= 0) {
        setStatus("lost")
      }
      return next
    })
  }, [])

  const handleWin = useCallback(() => setStatus("won"), [])

  const handleAddScore = useCallback((delta: number) => setScore((s) => s + delta), [])

  return (
    <div
      className="flex flex-col items-center gap-3"
      // Map game-specific colors to existing design tokens (5 total colors)
      style={
        {
          // background -> board background
          ["--game-bg" as any]: "var(--color-background)",
          // primary -> walls
          ["--game-wall" as any]: "var(--color-primary)",
          // foreground -> pellets
          ["--game-pellet" as any]: "var(--color-foreground)",
          // chart-4 -> pacman (usually yellowish)
          ["--game-pacman" as any]: "var(--color-chart-4)",
          // destructive -> ghost (red-ish)
          ["--game-ghost" as any]: "var(--color-destructive)",
        } as React.CSSProperties
      }
    >
      <GameHUD
        score={score}
        lives={lives}
        status={status}
        onStart={handleStart}
        onPauseResume={handlePauseResume}
        onDirection={handleDirection}
      />

      <GameCanvas
        ref={canvasRef}
        runKey={runKey}
        status={status}
        onScore={handleAddScore}
        onLifeLost={handleLifeLost}
        onWin={handleWin}
      />
    </div>
  )
}
