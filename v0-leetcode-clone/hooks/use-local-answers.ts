"use client"

import { useEffect, useState } from "react"

type StoredAnswer = {
  code: string
  createdAt?: string
}

function key(qid: string) {
  return `cc.answers.${qid}`
}

export function useLocalAnswers(qid: string) {
  const [answers, setAnswers] = useState<StoredAnswer[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key(qid))
      if (raw) setAnswers(JSON.parse(raw))
    } catch {
      // ignore
    }
  }, [qid])

  function persist(next: StoredAnswer[]) {
    setAnswers(next)
    try {
      localStorage.setItem(key(qid), JSON.stringify(next))
    } catch {
      // ignore
    }
  }

  return {
    answers,
    add: (a: StoredAnswer) => persist([{ ...a, createdAt: new Date().toISOString() }, ...answers]),
    clear: () => persist([]),
  }
}
