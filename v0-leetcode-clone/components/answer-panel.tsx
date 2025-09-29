"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useLocalAnswers } from "@/hooks/use-local-answers"
import { useState } from "react"

export function AnswerPanel({
  questionId,
  id,
}: {
  questionId: string
  id?: string
}) {
  const { answers, add } = useLocalAnswers(questionId)
  const [code, setCode] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!code.trim()) return
    add({ code })
    setCode("")
  }

  return (
    <Card id={id} className="p-4 md:p-6">
      <h2 className="mb-3 text-lg font-medium">Answers</h2>

      <form onSubmit={onSubmit} className="space-y-3">
        <label className="text-sm font-medium">Your solution (any language)</label>
        <Textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// Write your solution here"
          className="min-h-40 font-mono"
          aria-label="Answer editor"
        />
        <div className="flex items-center gap-2">
          <Button type="submit">Save Answer</Button>
          <span className="text-xs text-muted-foreground">Saved locally in your browser.</span>
        </div>
      </form>

      <div className="mt-6 space-y-3">
        {answers.length === 0 ? (
          <p className="text-sm text-muted-foreground">No answers yet.</p>
        ) : (
          answers.map((a, idx) => (
            <div key={idx} className="rounded-md border bg-card p-3 text-sm leading-relaxed">
              <pre className="whitespace-pre-wrap font-mono">{a.code}</pre>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
