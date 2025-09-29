"use client"

import { EditorProvider } from "@/components/editor/editor-context"
import { EditorCanvas } from "@/components/editor/editor-canvas"
import { EditorToolbar } from "@/components/editor/editor-toolbar"
import { LayersPanel } from "@/components/editor/layers-panel"
import { PropertiesPanel } from "@/components/editor/properties-panel"

export default function EditorPage() {
  return (
    <EditorProvider>
      <div className="flex h-dvh w-dvw flex-col bg-background text-foreground">
        <EditorToolbar />
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <aside className="border-b md:border-b-0 md:border-r border-border w-full md:w-64 shrink-0 bg-card">
            <LayersPanel />
          </aside>
          <main className="flex-1 min-w-0 bg-card">
            <EditorCanvas />
          </main>
          <aside className="border-t md:border-t-0 md:border-l border-border w-full md:w-72 shrink-0 bg-card">
            <PropertiesPanel />
          </aside>
        </div>
      </div>
    </EditorProvider>
  )
}
