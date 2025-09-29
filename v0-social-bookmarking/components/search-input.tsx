"use client"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

type Props = {
  value: string
  onChange: (v: string) => void
  className?: string
  placeholder?: string
}

export function SearchInput({ value, onChange, className, placeholder = "Search title, URL, tag…" }: Props) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9"
        placeholder={placeholder}
        aria-label="Search bookmarks"
      />
    </div>
  )
}
