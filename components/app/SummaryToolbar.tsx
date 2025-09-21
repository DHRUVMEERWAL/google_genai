"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/use-toast"
import { laySummary, documentMeta } from "@/src/mocks/data"
import { Download, Copy, Filter } from "lucide-react"

export function SummaryToolbar() {
  const [jurisdiction, setJurisdiction] = useState(documentMeta.jurisdiction)
  const { toast } = useToast()

  const handleCopySummary = () => {
    const summaryText = `
Document Analysis Summary

What it means: ${laySummary.whatItMeans}

Concrete risks: ${laySummary.concreteRisks}

Likely outcomes: ${laySummary.likelyOutcomes}

Next steps:
${laySummary.nextSteps.map((step) => `• ${step}`).join("\n")}

Assumptions:
${laySummary.assumptions.map((assumption) => `• ${assumption}`).join("\n")}

Confidence: ${Math.round(laySummary.confidence * 100)}%
    `.trim()

    navigator.clipboard.writeText(summaryText)
    toast({
      title: "Copied to clipboard",
      description: "Summary has been copied to your clipboard.",
    })
  }

  const handleExportPDF = () => {
    toast({
      title: "Export PDF",
      description: "PDF export is disabled in demo mode.",
      variant: "destructive",
    })
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold">Document Analysis</h2>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={jurisdiction} onValueChange={setJurisdiction}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Maharashtra, India">Maharashtra, India</SelectItem>
              <SelectItem value="Delhi, India">Delhi, India</SelectItem>
              <SelectItem value="Karnataka, India">Karnataka, India</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handleCopySummary}>
          <Copy className="h-4 w-4 mr-2" />
          Copy Summary
        </Button>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" onClick={handleExportPDF} disabled>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>PDF export is disabled in demo mode</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  )
}
