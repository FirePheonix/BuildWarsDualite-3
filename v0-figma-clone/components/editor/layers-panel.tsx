"use client"

import { useEditor } from "./editor-context"
import { Button } from "@/components/ui/button"

export function LayersPanel() {
  const { state, dispatch } = useEditor()
  const layers = [...state.shapes].map((s, i) => ({ ...s, index: i }))

  return (
    <div className="flex h-full flex-col">
      <div className="px-3 py-2 border-b border-border">
        <h2 className="text-sm font-medium">Layers</h2>
      </div>
      <div className="flex-1 overflow-auto">
        {layers.length === 0 ? (
          <p className="p-3 text-sm text-muted-foreground">No layers yet. Use tools to draw.</p>
        ) : (
          <ul className="divide-y divide-border">
            {layers.map((layer) => (
              <li
                key={layer.id}
                className={`flex items-center gap-2 px-2 py-2 ${state.selectedIds.includes(layer.id) ? "bg-accent" : ""}`}
                onClick={(e) => {
                  if (e.shiftKey) dispatch({ type: "TOGGLE_SELECT", id: layer.id })
                  else dispatch({ type: "SELECT_ONLY", id: layer.id })
                }}
              >
                <button
                  className="text-xs rounded border px-1 py-0.5"
                  onClick={(e) => {
                    e.stopPropagation()
                    dispatch({ type: "TOGGLE_VISIBILITY", id: layer.id })
                  }}
                  title="Toggle visibility"
                >
                  {layer.visible ? "👁️" : "🚫"}
                </button>
                <button
                  className="text-xs rounded border px-1 py-0.5"
                  onClick={(e) => {
                    e.stopPropagation()
                    dispatch({ type: "TOGGLE_LOCK", id: layer.id })
                  }}
                  title="Toggle lock"
                >
                  {layer.locked ? "🔒" : "🔓"}
                </button>
                <div className="flex-1">
                  <div className="text-sm">{layer.name || layer.type}</div>
                  <div className="text-xs text-muted-foreground">{layer.type}</div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      dispatch({ type: "REORDER", id: layer.id, dir: "up" })
                    }}
                  >
                    Up
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      dispatch({ type: "REORDER", id: layer.id, dir: "down" })
                    }}
                  >
                    Down
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
