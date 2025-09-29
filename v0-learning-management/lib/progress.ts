"use client"

import useSWR from "swr"

type CourseProgress = {
  completed: Record<string, boolean>
  quizzes: Record<string, boolean> // lessonId -> passed?
}
export type ProgressState = Record<string, CourseProgress> // courseId

const KEY = "studyflow-progress-v1"

const read = (): ProgressState => {
  if (typeof window === "undefined") return {}
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as ProgressState) : {}
  } catch {
    return {}
  }
}

const write = (data: ProgressState) => {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function useProgress() {
  const { data, mutate } = useSWR<ProgressState>(KEY, async () => read(), {
    fallbackData: {},
  })

  const set = (updater: (prev: ProgressState) => ProgressState) => {
    const next = updater(data || {})
    write(next)
    mutate(next, { revalidate: false })
  }

  const ensureCourse = (courseId: string, prev: ProgressState): ProgressState => {
    return {
      ...prev,
      [courseId]: prev[courseId] ?? { completed: {}, quizzes: {} },
    }
  }

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    set((prev) => {
      const base = ensureCourse(courseId, prev)
      const cp = base[courseId]
      const nextCompleted = { ...cp.completed, [lessonId]: !cp.completed[lessonId] }
      return { ...base, [courseId]: { ...cp, completed: nextCompleted } }
    })
  }

  const setQuizResult = (courseId: string, lessonId: string, passed: boolean) => {
    set((prev) => {
      const base = ensureCourse(courseId, prev)
      const cp = base[courseId]
      const nextQuizzes = { ...cp.quizzes, [lessonId]: passed }
      return { ...base, [courseId]: { ...cp, quizzes: nextQuizzes } }
    })
  }

  const resetProgress = () => {
    write({})
    mutate({}, { revalidate: false })
  }

  return {
    progress: data || {},
    toggleLessonComplete,
    setQuizResult,
    resetProgress,
  }
}
