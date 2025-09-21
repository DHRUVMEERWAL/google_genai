"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { materialityTags } from "@/src/mocks/data"
import { Search, X } from "lucide-react"

interface ClausesHeaderProps {
  onSearchChange?: (query: string) => void
}

export function ClausesHeader({ onSearchChange }: ClausesHeaderProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  useEffect(() => {
    onSearchChange?.(searchTerm)
  }, [searchTerm, onSearchChange])

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const getTagColor = (tag: string) => {
    const colors: Record<string, string> = {
      Fees: "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20",
      Penalties: "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20",
      "Lock-in": "bg-orange-500/10 text-orange-400 border-orange-500/20 hover:bg-orange-500/20",
      Arbitration: "bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20",
      "Auto-renewal": "bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20",
      Termination: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20 hover:bg-yellow-500/20",
      Notice: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20",
      "Governing law": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20",
    }
    return colors[tag] || "bg-gray-500/10 text-gray-400 border-gray-500/20 hover:bg-gray-500/20"
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Annotated Clauses</h2>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search clauses by title or content..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-12"
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Filter by tags</h3>
        <div className="flex flex-wrap gap-2">
          {materialityTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "outline"}
              className={`cursor-pointer transition-colors ${getTagColor(tag)}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
              {selectedTags.includes(tag) && <X className="h-3 w-3 ml-1" />}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}
