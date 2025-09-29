"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useReducer } from "react"
import type { EditorAction, EditorState, Shape } from "./types"

const initialState: EditorState = {
  shapes: [],
  selectedIds: [],
  tool: "select",
  zoom: 1,
  pan: { x: 0, y: 0 },
  isSpacePanning: false,
  drawingDraft: null,
  history: { past: [], future: [] },
}

function snapshot(state: EditorState): Omit<EditorState, "history"> {
  const { history: _h, ...rest } = state
  return JSON.parse(JSON.stringify(rest))
}

function withCommit(state: EditorState, next: EditorState, commit: boolean | undefined) {
  if (commit === false) return next
  // push to history
  next.history = {
    past: [...state.history.past, snapshot(state)],
    future: [],
  }
  return next
}

function reducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case "SET_TOOL":
      return { ...state, tool: action.tool }

    case "SET_ZOOM":
      return withCommit(state, { ...state, zoom: Math.max(0.1, Math.min(6, action.zoom)) }, true)

    case "PAN_BY":
      return { ...state, pan: { x: state.pan.x + action.dx, y: state.pan.y + action.dy } }

    case "SET_SPACE_PANNING":
      return { ...state, isSpacePanning: action.value }

    case "ADD_SHAPE": {
      const next = {
        ...state,
        shapes: [...state.shapes, action.shape],
        selectedIds: [action.shape.id],
        drawingDraft: null,
      }
      return withCommit(state, next, action.commit ?? true)
    }

    case "UPDATE_SHAPES": {
      const updated = state.shapes.map((s) => (state.selectedIds.includes(s.id) ? action.updater(s) : s))
      const next = { ...state, shapes: updated }
      return withCommit(state, next, action.commit ?? true)
    }

    case "DELETE_SELECTED": {
      const next = { ...state, shapes: state.shapes.filter((s) => !state.selectedIds.includes(s.id)), selectedIds: [] }
      return withCommit(state, next, true)
    }

    case "SELECT_ONLY":
      return { ...state, selectedIds: [action.id] }

    case "TOGGLE_SELECT": {
      const exists = state.selectedIds.includes(action.id)
      return {
        ...state,
        selectedIds: exists ? state.selectedIds.filter((i) => i !== action.id) : [...state.selectedIds, action.id],
      }
    }

    case "CLEAR_SELECTION":
      return { ...state, selectedIds: [] }

    case "REORDER": {
      const idx = state.shapes.findIndex((s) => s.id === action.id)
      if (idx === -1) return state
      const arr = [...state.shapes]
      const [item] = arr.splice(idx, 1)
      if (action.dir === "up") arr.splice(Math.min(idx + 1, arr.length), 0, item)
      if (action.dir === "down") arr.splice(Math.max(idx - 1, 0), 0, item)
      if (action.dir === "top") arr.push(item)
      if (action.dir === "bottom") arr.unshift(item)
      return withCommit(state, { ...state, shapes: arr }, true)
    }

    case "TOGGLE_VISIBILITY": {
      const arr = state.shapes.map((s) => (s.id === action.id ? { ...s, visible: !s.visible } : s))
      return withCommit(state, { ...state, shapes: arr }, true)
    }

    case "TOGGLE_LOCK": {
      const arr = state.shapes.map((s) => (s.id === action.id ? { ...s, locked: !s.locked } : s))
      return withCommit(state, { ...state, shapes: arr }, true)
    }

    case "SET_DRAFT":
      return { ...state, drawingDraft: action.draft ?? null }

    case "COMMIT":
      return withCommit(state, { ...state }, true)

    case "UNDO": {
      const past = [...state.history.past]
      if (past.length === 0) return state
      const prev = past.pop()!
      return { ...state, ...prev, history: { past, future: [snapshot(state), ...state.history.future] } } as EditorState
    }

    case "REDO": {
      const future = [...state.history.future]
      if (future.length === 0) return state
      const nxt = future.shift()!
      return { ...state, ...nxt, history: { past: [...state.history.past, snapshot(state)], future } } as EditorState
    }

    case "LOAD":
      return { ...state, ...action.state }

    default:
      return state
  }
}

const EditorContext = createContext<{ state: EditorState; dispatch: React.Dispatch<EditorAction> } | null>(null)

export function EditorProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // persistence
  useEffect(() => {
    const saved = localStorage.getItem("editor-state:v1")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        dispatch({ type: "LOAD", state: parsed })
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const { history, ...toSave } = state
    localStorage.setItem("editor-state:v1", JSON.stringify(toSave))
  }, [state])

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " && !e.repeat) {
        dispatch({ type: "SET_SPACE_PANNING", value: e.type === "keydown" })
        if (e.type === "keydown") e.preventDefault()
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault()
        if (e.shiftKey) dispatch({ type: "REDO" })
        else dispatch({ type: "UNDO" })
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d") {
        e.preventDefault()
        // duplicate selection with offset
        dispatch({
          type: "UPDATE_SHAPES",
          updater: (s) => s,
          commit: false,
        })
        // read current selected shapes to duplicate
        // use closure over state: safe enough for UX duplication
        const toCopy = state.shapes.filter((s) => state.selectedIds.includes(s.id))
        toCopy.forEach((s) => {
          const copy: Shape = {
            ...s,
            id: crypto.randomUUID(),
            name: `${s.name} copy`,
            x: s.x + 16,
            y: s.y + 16,
            locked: false,
            visible: true,
          }
          dispatch({ type: "ADD_SHAPE", shape: copy, commit: false })
        })
        dispatch({ type: "COMMIT" })
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (
          (e.target as HTMLElement)?.tagName.toLowerCase() === "input" ||
          (e.target as HTMLElement)?.tagName.toLowerCase() === "textarea"
        )
          return
        dispatch({ type: "DELETE_SELECTED" })
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        const delta = e.shiftKey ? 10 : 1
        e.preventDefault()
        const dx = e.key === "ArrowRight" ? delta : e.key === "ArrowLeft" ? -delta : 0
        const dy = e.key === "ArrowDown" ? delta : e.key === "ArrowUp" ? -delta : 0
        dispatch({
          type: "UPDATE_SHAPES",
          updater: (s) => ({ ...s, x: s.type === "line" ? s.x + dx : s.x + dx, y: s.y + dy }),
        })
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("keyup", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("keyup", onKey)
    }
  }, [state.selectedIds, state.shapes])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>
}

export function useEditor() {
  const ctx = useContext(EditorContext)
  if (!ctx) throw new Error("useEditor must be used within EditorProvider")
  return ctx
}
