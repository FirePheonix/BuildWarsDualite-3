import type { Metadata } from "next"
import QuestionsClient from "./questions-client"

export const metadata: Metadata = {
  title: "CodeCrack • Questions",
  description: "Practice coding interview problems.",
}

export default function Page() {
  return <QuestionsClient />
}
