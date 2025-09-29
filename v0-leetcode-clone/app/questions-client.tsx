"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useMemo, useState } from "react"
import { questions, type Question } from "@/lib/questions-data"

function DifficultyBadge({ value }: { value: Question["difficulty"] }) {
  const styles =
    value === "Easy"
      ? "bg-accent text-accent-foreground"
      : value === "Medium"
        ? "bg-secondary text-secondary-foreground"
        : "bg-destructive text-destructive-foreground"
  return <Badge className={styles}>{value}</Badge>
}

export default function QuestionsClient() {
  const [q, setQ] = useState("")
  const [difficulty, setDifficulty] = useState<"All" | Question["difficulty"]>("All")

  const filtered = useMemo(() => {
    return questions
      .filter((item) => (q ? item.title.toLowerCase().includes(q.toLowerCase()) : true))
      .filter((item) => (difficulty === "All" ? true : item.difficulty === difficulty))
  }, [q, difficulty])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Practice Questions</h1>
        <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search questions..."
            className="md:w-72"
            aria-label="Search questions"
          />
          <div className="flex items-center gap-2">
            <Button variant={difficulty === "All" ? "default" : "outline"} onClick={() => setDifficulty("All")}>
              All
            </Button>
            <Button variant={difficulty === "Easy" ? "default" : "outline"} onClick={() => setDifficulty("Easy")}>
              Easy
            </Button>
            <Button variant={difficulty === "Medium" ? "default" : "outline"} onClick={() => setDifficulty("Medium")}>
              Medium
            </Button>
            <Button variant={difficulty === "Hard" ? "default" : "outline"} onClick={() => setDifficulty("Hard")}>
              Hard
            </Button>
          </div>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b px-4 py-2 text-xs text-muted-foreground md:px-6">
          <span>Title</span>
          <span>Difficulty</span>
          <span>Acceptance</span>
        </div>

        <ul>
          {filtered.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 items-center border-t px-4 py-3 md:grid-cols-[1fr_auto_auto] md:px-6"
            >
              <div className="flex items-center justify-between md:justify-start">
                <Link href={`/questions/${item.id}`} className="font-medium hover:underline">
                  {item.title}
                </Link>
                <div className="mt-2 flex items-center gap-2 md:ml-3 md:mt-0 md:hidden">
                  <DifficultyBadge value={item.difficulty} />
                  <span className="text-sm text-muted-foreground">{(item.acceptance * 100).toFixed(0)}%</span>
                </div>
              </div>

              <div className="hidden md:block">
                <DifficultyBadge value={item.difficulty} />
              </div>

              <div className="hidden text-sm text-muted-foreground md:block">{(item.acceptance * 100).toFixed(0)}%</div>
            </li>
          ))}
        </ul>
      </Card>
      <p className="text-sm text-muted-foreground">
        Sample data for demo only. Add more problems in lib/questions-data.ts.
      </p>
    </div>
  )
}
