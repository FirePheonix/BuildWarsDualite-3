"use client"

import { useEditor } from "./editor-context"
import type { Shape, Tool } from "./types"
import { Button } from "@/components/ui/button"

const tools: { id: Tool; label: string }[] = [
  { id: "select", label: "Select" },
  { id: "rect", label: "Rect" },
  { id: "ellipse", label: "Ellipse" },
  { id: "line", label: "Line" },
  { id: "text", label: "Text" },
  { id: "pan", label: "Pan" },
]

export function EditorToolbar() {
  const { state, dispatch } = useEditor()

  const addSample = () => {
    const base = (partial: Partial<Shape>, type: Shape["type"]): Shape =>
      ({
        id: crypto.randomUUID(),
        name: `${type}`,
        type,
        x: 100,
        y: 100,
        width: 160,
        height: 100,
        rotation: 0,
        fill: "oklch(0.85 0.05 240)",
        stroke: "oklch(0.35 0.05 240)",
        strokeWidth: 2,
        opacity: 1,
        visible: true,
        locked: false,
        ...(type === "text" ? { text: "Text", fontSize: 20 } : {}),
        ...partial,
      }) as Shape

    dispatch({ type: "ADD_SHAPE", shape: base({}, "rect"), commit: false })
    dispatch({ type: "ADD_SHAPE", shape: base({ x: 320, fill: "oklch(0.92 0 0)" }, "ellipse"), commit: false })
    dispatch({
      type: "ADD_SHAPE",
      shape: base({ x: 540, type: "line", width: 140, height: 0 } as any, "line"),
      commit: false,
    })
    dispatch({ type: "ADD_SHAPE", shape: base({ x: 220, y: 260 } as any, "text"), commit: false })
    dispatch({ type: "COMMIT" })
  }

  const exportSVG = () => {
    const svg = document.getElementById("editor-svg") as SVGSVGElement | null
    if (!svg) return
    const clone = svg.cloneNode(true) as SVGSVGElement
    // remove draft layer
    const draft = clone.querySelector("#draft-layer")
    draft?.parentElement?.removeChild(draft)
    const blob = new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "canvas.svg"
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportPNG = async () => {
    const svg = document.getElementById("editor-svg") as SVGSVGElement | null
    if (!svg) return
    const clone = svg.cloneNode(true) as SVGSVGElement
    const draft = clone.querySelector("#draft-layer")
    draft?.parentElement?.removeChild(draft)
    const svgString = new XMLSerializer().serializeToString(clone)
    const img = new Image()
    img.crossOrigin = "anonymous"
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString)
    img.src = url
    await img.decode()
    const canvas = document.createElement("canvas")
    canvas.width = svg.viewBox.baseVal.width
    canvas.height = svg.viewBox.baseVal.height
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(img, 0, 0)
    const pngUrl = canvas.toDataURL("image/png")
    const a = document.createElement("a")
    a.href = pngUrl
    a.download = "canvas.png"
    a.click()
  }

  return (
    <div className="flex items-center gap-2 border-b border-border bg-card/80 backdrop-blur px-3 py-2">
      <div className="flex items-center gap-1">
        {tools.map((t) => (
          <Button
            key={t.id}
            variant={state.tool === t.id ? "default" : "ghost"}
            className={state.tool === t.id ? "bg-primary text-primary-foreground" : ""}
            onClick={() => dispatch({ type: "SET_TOOL", tool: t.id })}
          >
            {t.label}
          </Button>
        ))}
      </div>
      <div className="mx-2 h-6 w-px bg-border" />
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={() => dispatch({ type: "UNDO" })}>
          Undo
        </Button>
        <Button variant="outline" onClick={() => dispatch({ type: "REDO" })}>
          Redo
        </Button>
      </div>
      <div className="mx-2 h-6 w-px bg-border" />
      <div className="flex items-center gap-1">
        <Button variant="outline" onClick={() => dispatch({ type: "SET_ZOOM", zoom: state.zoom - 0.1 })}>
          -
        </Button>
        <span className="min-w-12 text-center text-sm">{Math.round(state.zoom * 100)}%</span>
        <Button variant="outline" onClick={() => dispatch({ type: "SET_ZOOM", zoom: state.zoom + 0.1 })}>
          +
        </Button>
        <Button variant="ghost" onClick={() => dispatch({ type: "SET_ZOOM", zoom: 1 })}>
          Reset
        </Button>
      </div>
      <div className="mx-2 h-6 w-px bg-border" />
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" onClick={addSample}>
          Add Sample
        </Button>
        <Button variant="outline" onClick={exportSVG}>
          Export SVG
        </Button>
        <Button onClick={exportPNG}>Export PNG</Button>
      </div>
    </div>
  )
}
