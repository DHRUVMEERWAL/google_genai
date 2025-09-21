"use client"

import { useState, useEffect } from "react"
import { ClauseCard } from "@/components/app/ClauseCard"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { clauses } from "@/src/mocks/data"
import { FileX, RotateCcw } from "lucide-react"

interface ClausesListProps {
  selectedTags?: string[]
  showHighImpact?: boolean
  showHighConfidence?: boolean
  searchQuery?: string
}

export function ClausesList({
  selectedTags = [],
  showHighImpact = false,
  showHighConfidence = false,
  searchQuery = "",
}: ClausesListProps) {
  const [filteredClauses, setFilteredClauses] = useState(clauses)
  const { toast } = useToast()

  useEffect(() => {
    let filtered = clauses

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter((clause) => clause.tags.some((tag) => selectedTags.includes(tag)))
    }

    // Filter by high confidence
    if (showHighConfidence) {
      filtered = filtered.filter((clause) => clause.confidence > 0.7)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (clause) =>
          clause.title.toLowerCase().includes(query) ||
          clause.extract.toLowerCase().includes(query) ||
          clause.whatItMeans.toLowerCase().includes(query),
      )
    }

    setFilteredClauses(filtered)
  }, [selectedTags, showHighImpact, showHighConfidence, searchQuery])

  const handleClearFilters = () => {
    toast({
      title: "Filters reset",
      description: "All filters have been cleared.",
    })
  }

  if (filteredClauses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FileX className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-2">No clauses found</h3>
        <p className="text-muted-foreground mb-4">No clauses match your current search and filter criteria.</p>
        <Button variant="outline" onClick={handleClearFilters}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Clear filters
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {filteredClauses.map((clause) => (
        <ClauseCard key={clause.clauseId} clause={clause} />
      ))}
    </div>
  )
}
