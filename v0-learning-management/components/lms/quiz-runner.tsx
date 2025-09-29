"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { Quiz } from "@/lib/mock-data"
import { useProgress } from "@/lib/progress"

export function QuizRunner({
  courseId,
  lessonId,
  quiz,
}: {
  courseId: string
  lessonId: string
  quiz: Quiz
}) {
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const { setQuizResult } = useProgress()

  const submit = () => {
    if (!selected) return
    const isCorrect = selected === quiz.correctId
    setSubmitted(true)
    setQuizResult(courseId, lessonId, isCorrect)
  }

  const reset = () => {
    setSelected(null)
    setSubmitted(false)
  }

  return (
    <div>
      <p className="font-medium mb-3">{quiz.question}</p>
      <ul className="grid gap-2">
        {quiz.options.map((o) => {
          const isCorrect = submitted && o.id === quiz.correctId
          const isWrong = submitted && selected === o.id && !isCorrect
          return (
            <li key={o.id}>
              <button
                onClick={() => !submitted && setSelected(o.id)}
                className={[
                  "w-full text-left rounded border px-3 py-2",
                  "hover:bg-muted/50",
                  selected === o.id && !submitted ? "border-primary" : "border-border",
                  isCorrect ? "bg-primary text-primary-foreground" : "",
                  isWrong ? "bg-destructive/20 border-destructive" : "",
                ].join(" ")}
                aria-pressed={selected === o.id}
              >
                {o.label}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="flex gap-2 mt-3">
        <Button onClick={submit} disabled={!selected || submitted}>
          Submit
        </Button>
        <Button variant="secondary" onClick={reset} disabled={!submitted}>
          Try again
        </Button>
      </div>
    </div>
  )
}
