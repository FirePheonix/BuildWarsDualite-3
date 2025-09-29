"use client"

import type React from "react"

import { useCallback, useMemo, useRef, useState } from "react"
import { useEditor } from "./editor-context"
import type { Shape } from "./types"
import { cn } from "@/lib/utils"

type DragState =
  | { mode: "none" }
  | { mode: "move"; start: { x: number; y: number }; orig: { x: number; y: number }[] }
  | { mode: "resize"; handle: "se" | "nw" | "ne" | "sw"; start: { x: number; y: number }; orig: Shape[] }
  | { mode: "pan"; start: { x: number; y: number }; orig: { x: number; y: number } }

export function EditorCanvas() {
  const { state, dispatch } = useEditor()
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [drag, setDrag] = useState<DragState>({ mode: "none" })

  const viewBox = useMemo(() => {
    const w = 1600
    const h = 1000
    const x = -state.pan.x
    const y = -state.pan.y
    return `${x} ${y} ${w / state.zoom} ${h / state.zoom}`
  }, [state.pan.x, state.pan.y, state.zoom])

  const toSvgPoint = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current!
    const pt = svg.createSVGPoint()
    pt.x = clientX
    pt.y = clientY
    const ctm = svg.getScreenCTM()
    if (!ctm) return { x: 0, y: 0 }
    const inv = ctm.inverse()
    const sp = pt.matrixTransform(inv)
    return { x: sp.x, y: sp.y }
  }, [])

  const onBackgroundDown = (e: React.MouseEvent) => {
    if (state.tool === "pan" || state.isSpacePanning) {
      const p = toSvgPoint(e.clientX, e.clientY)
      setDrag({ mode: "pan", start: p, orig: { ...state.pan } })
      return
    }

    if (state.tool === "select") {
      if (!e.shiftKey) dispatch({ type: "CLEAR_SELECTION" })
      return
    }

    // start drawing new shape
    const p = toSvgPoint(e.clientX, e.clientY)
    const id = crypto.randomUUID()
    const base: Omit<Shape, "type"> = {
      id,
      name: "Shape",
      x: p.x,
      y: p.y,
      width: 0,
      height: 0,
      rotation: 0,
      fill: "oklch(0.95 0 0)",
      stroke: "oklch(0.45 0.02 240)",
      strokeWidth: 2,
      opacity: 1,
      visible: true,
      locked: false,
    }
    let shape: Shape
    if (state.tool === "rect") shape = { ...base, type: "rect" }
    else if (state.tool === "ellipse") shape = { ...base, type: "ellipse" }
    else if (state.tool === "line") shape = { ...base, type: "line" }
    else shape = { ...base, type: "text", text: "Text", fontSize: 20 }
    dispatch({ type: "SET_DRAFT", draft: shape })
  }

  const onMouseMove = (e: React.MouseEvent) => {
    // pan
    if (drag.mode === "pan") {
      const p = toSvgPoint(e.clientX, e.clientY)
      dispatch({ type: "PAN_BY", dx: p.x - drag.start.x, dy: p.y - drag.start.y })
      return
    }
    // draw
    if (state.drawingDraft) {
      const p = toSvgPoint(e.clientX, e.clientY)
      const dx = p.x - state.drawingDraft.x
      const dy = p.y - state.drawingDraft.y
      const draft: Shape = { ...state.drawingDraft, width: dx, height: dy }
      dispatch({ type: "SET_DRAFT", draft })
      return
    }
    // move or resize
    if (drag.mode === "move") {
      const p = toSvgPoint(e.clientX, e.clientY)
      const dx = p.x - drag.start.x
      const dy = p.y - drag.start.y
      const originals = drag.orig
      dispatch({
        type: "UPDATE_SHAPES",
        updater: (s) => {
          const i = state.selectedIds.indexOf(s.id)
          if (i === -1) return s
          return { ...s, x: originals[i].x + dx, y: originals[i].y + dy }
        },
        commit: false,
      })
      return
    }
    if (drag.mode === "resize") {
      const p = toSvgPoint(e.clientX, e.clientY)
      const { start, handle, orig } = drag
      const draftArr = orig.map((s) => {
        let nx = s.x
        let ny = s.y
        let nw = s.width
        let nh = s.height
        const dx = p.x - start.x
        const dy = p.y - start.y
        if (handle === "se") {
          nw = s.width + dx
          nh = s.height + dy
        } else if (handle === "nw") {
          nx = s.x + dx
          ny = s.y + dy
          nw = s.width - dx
          nh = s.height - dy
        } else if (handle === "ne") {
          ny = s.y + dy
          nw = s.width + dx
          nh = s.height - dy
        } else if (handle === "sw") {
          nx = s.x + dx
          nw = s.width - dx
          nh = s.height + dy
        }
        return { ...s, x: nx, y: ny, width: nw, height: nh }
      })
      // apply without commit for live feedback
      draftArr.forEach((draft) => {
        // single updater pass: we rely on id match
        // this is simplified for clarity
        dispatch({
          type: "UPDATE_SHAPES",
          updater: (s) => (s.id === draft.id ? draft : s),
          commit: false,
        })
      })
      return
    }
  }

  const onMouseUp = () => {
    if (state.drawingDraft) {
      // finalize shape
      const s = normalizeDraftRectLike(state.drawingDraft)
      dispatch({ type: "ADD_SHAPE", shape: s })
      return
    }
    if (drag.mode === "move" || drag.mode === "resize") {
      dispatch({ type: "COMMIT" })
    }
    setDrag({ mode: "none" })
  }

  const onShapeMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    const s = state.shapes.find((sh) => sh.id === id)
    if (!s || s.locked) return
    if (state.tool !== "select") return
    if (e.shiftKey) dispatch({ type: "TOGGLE_SELECT", id })
    else dispatch({ type: "SELECT_ONLY", id })
    const start = toSvgPoint(e.clientX, e.clientY)
    const orig = state.selectedIds.includes(id)
      ? state.selectedIds.map((sid) => {
          const ss = state.shapes.find((x) => x.id === sid)!
          return { x: ss.x, y: ss.y }
        })
      : [{ x: s.x, y: s.y }]
    setDrag({ mode: "move", start, orig })
  }

  const onHandleMouseDown = (e: React.MouseEvent, handle: "se" | "nw" | "ne" | "sw") => {
    e.stopPropagation()
    const start = toSvgPoint(e.clientX, e.clientY)
    const orig = state.shapes.filter((s) => state.selectedIds.includes(s.id))
    setDrag({ mode: "resize", handle, start, orig })
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-muted/30">
      <svg
        id="editor-svg"
        ref={svgRef}
        viewBox={viewBox}
        className="h-full w-full cursor-crosshair"
        onMouseDown={onBackgroundDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onDoubleClick={() => dispatch({ type: "SET_ZOOM", zoom: state.zoom + 0.2 })}
      >
        {/* background */}
        <rect x={-20000} y={-20000} width={40000} height={40000} fill="url(#grid)" />
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="oklch(0.98 0 0)" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.9 0 0)" strokeWidth="1" />
          </pattern>
        </defs>

        <g id="shapes-layer">
          {state.shapes.map((s) =>
            s.visible ? (
              <g key={s.id} transform={`rotate(${s.rotation}, ${s.x}, ${s.y})`}>
                {renderShape(s)}
                {/* selection outline */}
                {state.selectedIds.includes(s.id) ? (
                  <rect
                    x={Math.min(s.x, s.x + s.width)}
                    y={Math.min(s.y, s.y + s.height)}
                    width={Math.abs(s.width)}
                    height={Math.abs(s.height)}
                    fill="none"
                    stroke="oklch(0.55 0.21 264)"
                    strokeDasharray="4 4"
                  />
                ) : null}
                <rect
                  x={Math.min(s.x, s.x + s.width)}
                  y={Math.min(s.y, s.y + s.height)}
                  width={Math.abs(s.width)}
                  height={Math.abs(s.height)}
                  fill="transparent"
                  onMouseDown={(e) => onShapeMouseDown(e, s.id)}
                />
              </g>
            ) : null,
          )}
        </g>

        {/* draft */}
        <g id="draft-layer" pointerEvents="none">
          {state.drawingDraft ? renderDraft(state.drawingDraft) : null}
        </g>

        {/* resize handles */}
        {state.tool === "select" &&
          state.shapes
            .filter((s) => state.selectedIds.includes(s.id))
            .slice(-1)
            .map((s) => {
              const x = Math.min(s.x, s.x + s.width)
              const y = Math.min(s.y, s.y + s.height)
              const w = Math.abs(s.width)
              const h = Math.abs(s.height)
              const size = 8
              return (
                <g key={`handles-${s.id}`}>
                  <rect
                    className="fill-primary"
                    x={x - size / 2}
                    y={y - size / 2}
                    width={size}
                    height={size}
                    onMouseDown={(e) => onHandleMouseDown(e, "nw")}
                  />
                  <rect
                    className="fill-primary"
                    x={x + w - size / 2}
                    y={y - size / 2}
                    width={size}
                    height={size}
                    onMouseDown={(e) => onHandleMouseDown(e, "ne")}
                  />
                  <rect
                    className="fill-primary"
                    x={x - size / 2}
                    y={y + h - size / 2}
                    width={size}
                    height={size}
                    onMouseDown={(e) => onHandleMouseDown(e, "sw")}
                  />
                  <rect
                    className="fill-primary"
                    x={x + w - size / 2}
                    y={y + h - size / 2}
                    width={size}
                    height={size}
                    onMouseDown={(e) => onHandleMouseDown(e, "se")}
                  />
                </g>
              )
            })}
      </svg>

      <div
        className={cn(
          "pointer-events-none absolute inset-2 flex items-start justify-start text-xs text-muted-foreground",
          state.isSpacePanning || state.tool === "pan" ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="rounded bg-card/70 px-2 py-1 border border-border">Pan mode: drag to move canvas</span>
      </div>
    </div>
  )
}

function renderShape(s: Shape) {
  const x1 = s.x
  const y1 = s.y
  const x2 = s.x + s.width
  const y2 = s.y + s.height

  if (s.type === "rect")
    return (
      <rect
        x={Math.min(x1, x2)}
        y={Math.min(y1, y2)}
        width={Math.abs(s.width)}
        height={Math.abs(s.height)}
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth={s.strokeWidth}
        opacity={s.opacity}
      />
    )
  if (s.type === "ellipse")
    return (
      <ellipse
        cx={Math.min(x1, x2) + Math.abs(s.width) / 2}
        cy={Math.min(y1, y2) + Math.abs(s.height) / 2}
        rx={Math.abs(s.width) / 2}
        ry={Math.abs(s.height) / 2}
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth={s.strokeWidth}
        opacity={s.opacity}
      />
    )
  if (s.type === "line")
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={s.stroke} strokeWidth={s.strokeWidth} opacity={s.opacity} />
  // text
  const ts = s as any as { text: string; fontSize: number }
  return (
    <text x={x1} y={y1} fontSize={ts.fontSize} fill={s.stroke} opacity={s.opacity} dominantBaseline="hanging">
      {ts.text}
    </text>
  )
}

function renderDraft(s: Shape) {
  if (s.type === "line")
    return (
      <line
        x1={s.x}
        y1={s.y}
        x2={s.x + s.width}
        y2={s.y + s.height}
        stroke="oklch(0.45 0.08 240)"
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
    )
  return (
    <rect
      x={s.x}
      y={s.y}
      width={s.width}
      height={s.height}
      fill="none"
      stroke="oklch(0.45 0.08 240)"
      strokeWidth={1.5}
      strokeDasharray="4 3"
    />
  )
}

function normalizeDraftRectLike(s: Shape): Shape {
  // ensure width/height positive with corrected origin
  let { x, y, width, height } = s
  if (width < 0) {
    x = x + width
    width = Math.abs(width)
  }
  if (height < 0) {
    y = y + height
    height = Math.abs(height)
  }
  return { ...s, x, y, width, height }
}
