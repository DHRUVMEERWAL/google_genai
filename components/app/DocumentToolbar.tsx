"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Download, Share, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface DocumentToolbarProps {
  showAnnotations: boolean
  onToggleAnnotations: (show: boolean) => void
}

export function DocumentToolbar({ showAnnotations, onToggleAnnotations }: DocumentToolbarProps) {
  const router = useRouter()

  return (
    <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2">
          <h2 className="font-semibold">Professional Services Agreement</h2>
          <Badge variant="outline" className="text-xs">
            4 annotations
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => onToggleAnnotations(!showAnnotations)}>
          {showAnnotations ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
          {showAnnotations ? "Hide" : "Show"} Annotations
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
        <Button variant="outline" size="sm">
          <Share className="h-4 w-4 mr-2" />
          Share
        </Button>
      </div>
    </div>
  )
}
