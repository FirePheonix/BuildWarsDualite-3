export type Tool = "select" | "rect" | "ellipse" | "line" | "text" | "pan"

export type BaseShape = {
  id: string
  name: string
  type: "rect" | "ellipse" | "line" | "text"
  x: number
  y: number
  width: number
  height: number
  rotation: number
  fill: string
  stroke: string
  strokeWidth: number
  opacity: number
  visible: boolean
  locked: boolean
}

export type LineShape = BaseShape & {
  type: "line"
  // line uses x,y as x1,y1 and width,height to compute x2,y2
}

export type TextShape = BaseShape & {
  type: "text"
  text: string
  fontSize: number
}

export type Shape = BaseShape | LineShape | TextShape

export type EditorState = {
  shapes: Shape[]
  selectedIds: string[]
  tool: Tool
  zoom: number
  pan: { x: number; y: number }
  isSpacePanning: boolean
  drawingDraft?: Shape | null
  history: { past: Omit<EditorState, "history">[]; future: Omit<EditorState, "history">[] }
}

export type EditorAction =
  | { type: "SET_TOOL"; tool: Tool }
  | { type: "SET_ZOOM"; zoom: number }
  | { type: "PAN_BY"; dx: number; dy: number }
  | { type: "SET_SPACE_PANNING"; value: boolean }
  | { type: "ADD_SHAPE"; shape: Shape; commit?: boolean }
  | { type: "UPDATE_SHAPES"; updater: (s: Shape) => Shape; commit?: boolean }
  | { type: "DELETE_SELECTED" }
  | { type: "SELECT_ONLY"; id: string }
  | { type: "TOGGLE_SELECT"; id: string }
  | { type: "CLEAR_SELECTION" }
  | { type: "REORDER"; id: string; dir: "up" | "down" | "top" | "bottom" }
  | { type: "TOGGLE_VISIBILITY"; id: string }
  | { type: "TOGGLE_LOCK"; id: string }
  | { type: "SET_DRAFT"; draft?: Shape | null }
  | { type: "COMMIT" }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "LOAD"; state: Partial<EditorState> }
