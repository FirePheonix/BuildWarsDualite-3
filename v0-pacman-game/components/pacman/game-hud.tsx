"use client"

import { Button } from "@/components/ui/button"

type Props = {
  score: number
  lives: number
  status: "ready" | "running" | "paused" | "won" | "lost"
  onStart: () => void
  onPauseResume: () => void
  onDirection: (dir: "up" | "down" | "left" | "right") => void
}

export default function GameHUD({ score, lives, status, onStart, onPauseResume, onDirection }: Props) {
  const statusLabel =
    status === "ready"
      ? "Ready"
      : status === "running"
        ? "Running"
        : status === "paused"
          ? "Paused"
          : status === "won"
            ? "You Win!"
            : "Game Over"

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="w-full flex items-center justify-between gap-3">
        <div className="text-sm md:text-base">
          <span className="font-medium">Score:</span> {score}
        </div>
        <div className="text-sm md:text-base">
          <span className="font-medium">Lives:</span> {lives}
        </div>
        <div className="text-sm md:text-base">
          <span className="font-medium">Status:</span> {statusLabel}
        </div>
      </div>

      <div className="w-full flex items-center justify-center gap-2">
        <Button variant="default" onClick={onStart} aria-label={status === "running" ? "Restart game" : "Start game"}>
          {status === "running" ? "Restart" : "Start"}
        </Button>
        <Button
          variant="secondary"
          onClick={onPauseResume}
          disabled={status !== "running" && status !== "paused"}
          aria-label={status === "paused" ? "Resume game" : "Pause game"}
        >
          {status === "paused" ? "Resume" : "Pause"}
        </Button>
      </div>

      {/* On-screen D-Pad for touch */}
      <div className="grid grid-cols-3 gap-2 select-none" aria-label="On-screen directional controls">
        <div />
        <Button size="icon" variant="outline" aria-label="Move up" onClick={() => onDirection("up")}>
          ↑
        </Button>
        <div />
        <Button size="icon" variant="outline" aria-label="Move left" onClick={() => onDirection("left")}>
          ←
        </Button>
        <div />
        <Button size="icon" variant="outline" aria-label="Move right" onClick={() => onDirection("right")}>
          →
        </Button>
        <div />
        <Button size="icon" variant="outline" aria-label="Move down" onClick={() => onDirection("down")}>
          ↓
        </Button>
        <div />
      </div>
    </div>
  )
}
