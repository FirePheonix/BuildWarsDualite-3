"use client"

export function ProgressBar({ value = 0 }: { value?: number }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className="w-full h-2 bg-muted rounded">
      <div
        className="h-full rounded bg-primary transition-[width]"
        style={{ width: `${pct}%` }}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        role="progressbar"
      />
    </div>
  )
}
