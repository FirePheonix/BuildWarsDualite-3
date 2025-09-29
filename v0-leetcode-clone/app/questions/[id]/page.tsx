import Link from "next/link"
import { notFound } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { questions } from "@/lib/questions-data"
import { AnswerPanel } from "@/components/answer-panel"

export default function QuestionDetail({
  params,
}: {
  params: { id: string }
}) {
  const item = questions.find((q) => q.id === params.id)
  if (!item) return notFound()

  const difficultyStyles =
    item.difficulty === "Easy"
      ? "bg-accent text-accent-foreground"
      : item.difficulty === "Medium"
        ? "bg-secondary text-secondary-foreground"
        : "bg-destructive text-destructive-foreground"

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Link href="/" className="text-sm text-muted-foreground hover:underline">
            ← Back to Questions
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">{item.title}</h1>
          <div className="flex items-center gap-3">
            <Badge className={difficultyStyles}>{item.difficulty}</Badge>
            <span className="text-sm text-muted-foreground">Acceptance {(item.acceptance * 100).toFixed(0)}%</span>
          </div>
        </div>
        <Button asChild>
          <a href="#answers">Answer</a>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-4 md:p-6">
          <h2 className="mb-2 text-lg font-medium">Description</h2>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{item.description}</p>

          {item.examples?.length ? (
            <div className="mt-6 space-y-4">
              <h3 className="text-sm font-medium">Examples</h3>
              {item.examples.map((ex, i) => (
                <div key={i} className="rounded-md border bg-card">
                  <div className="grid gap-2 p-4 text-sm">
                    <div>
                      <span className="font-medium">Input:</span> <code>{ex.input}</code>
                    </div>
                    <div>
                      <span className="font-medium">Output:</span> <code>{ex.output}</code>
                    </div>
                    {ex.explanation ? <p className="text-muted-foreground">{ex.explanation}</p> : null}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {item.constraints?.length ? (
            <div className="mt-6 space-y-2">
              <h3 className="text-sm font-medium">Constraints</h3>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                {item.constraints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </Card>

        <AnswerPanel id="answers" questionId={item.id} />
      </div>
    </div>
  )
}
