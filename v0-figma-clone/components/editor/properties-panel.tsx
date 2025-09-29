"use client"

import type React from "react"

import { useEditor } from "./editor-context"
import type { Shape } from "./types"

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 py-2">
      <label className="w-24 text-xs text-muted-foreground">{label}</label>
      <div className="flex-1">{children}</div>
    </div>
  )
}

export function PropertiesPanel() {
  const { state, dispatch } = useEditor()
  const selected = state.shapes.filter((s) => state.selectedIds.includes(s.id))

  if (selected.length === 0)
    return (
      <div className="p-3">
        <h2 className="text-sm font-medium mb-2">Properties</h2>
        <p className="text-sm text-muted-foreground">Select a shape to edit.</p>
      </div>
    )

  if (selected.length > 1)
    return (
      <div className="p-3">
        <h2 className="text-sm font-medium mb-2">Properties ({selected.length} selected)</h2>
        <Row label="Fill">
          <input
            type="color"
            defaultValue="#ffffff"
            onChange={(e) =>
              dispatch({
                type: "UPDATE_SHAPES",
                updater: (s) => ({ ...s, fill: e.target.value }),
              })
            }
          />
        </Row>
        <Row label="Stroke">
          <input
            type="color"
            defaultValue="#000000"
            onChange={(e) =>
              dispatch({
                type: "UPDATE_SHAPES",
                updater: (s) => ({ ...s, stroke: e.target.value }),
              })
            }
          />
        </Row>
      </div>
    )

  const s = selected[0]!

  const update = (patch: Partial<Shape>) =>
    dispatch({
      type: "UPDATE_SHAPES",
      updater: (sh) => (sh.id === s.id ? ({ ...sh, ...patch } as Shape) : sh),
    })

  return (
    <div className="p-3">
      <h2 className="text-sm font-medium mb-2">Properties</h2>
      <Row label="Name">
        <input
          className="w-full rounded border bg-background px-2 py-1"
          value={s.name}
          onChange={(e) => update({ name: e.target.value as any })}
        />
      </Row>
      <Row label="Position">
        <div className="grid grid-cols-2 gap-2">
          <input
            className="rounded border bg-background px-2 py-1"
            type="number"
            value={Math.round(s.x)}
            onChange={(e) => update({ x: Number(e.target.value) })}
          />
          <input
            className="rounded border bg-background px-2 py-1"
            type="number"
            value={Math.round(s.y)}
            onChange={(e) => update({ y: Number(e.target.value) })}
          />
        </div>
      </Row>
      <Row label="Size">
        <div className="grid grid-cols-2 gap-2">
          <input
            className="rounded border bg-background px-2 py-1"
            type="number"
            value={Math.round(Math.abs(s.width))}
            onChange={(e) => update({ width: Number(e.target.value) })}
          />
          <input
            className="rounded border bg-background px-2 py-1"
            type="number"
            value={Math.round(Math.abs(s.height))}
            onChange={(e) => update({ height: Number(e.target.value) })}
          />
        </div>
      </Row>
      <Row label="Rotation">
        <input
          className="rounded border bg-background px-2 py-1 w-full"
          type="number"
          value={s.rotation}
          onChange={(e) => update({ rotation: Number(e.target.value) })}
        />
      </Row>
      <Row label="Fill">
        <input
          className="w-full"
          type="color"
          value={toColorHex(s.fill)}
          onChange={(e) => update({ fill: e.target.value })}
        />
      </Row>
      <Row label="Stroke">
        <div className="flex items-center gap-2">
          <input type="color" value={toColorHex(s.stroke)} onChange={(e) => update({ stroke: e.target.value })} />
          <input
            className="rounded border bg-background px-2 py-1 w-20"
            type="number"
            value={s.strokeWidth}
            min={0}
            onChange={(e) => update({ strokeWidth: Number(e.target.value) })}
          />
        </div>
      </Row>
      <Row label="Opacity">
        <input
          className="w-full"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={s.opacity}
          onChange={(e) => update({ opacity: Number(e.target.value) })}
        />
      </Row>
      {s.type === "text" ? (
        <Row label="Text">
          <textarea
            className="w-full rounded border bg-background px-2 py-1"
            value={(s as any).text}
            onChange={(e) => update({ ...(s as any), text: e.target.value } as any)}
          />
        </Row>
      ) : null}
    </div>
  )
}

// helper to tolerate non-hex color strings
function toColorHex(input: string) {
  if (input.startsWith("#")) return input
  // fallback: simple map for our defaults
  if (input.includes("oklch")) {
    // approximate to gray/blue depending on lightness
    return /0\.9|0\.95/.test(input) ? "#ffffff" : "#2563eb"
  }
  return "#000000"
}
