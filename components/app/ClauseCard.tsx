"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { EvidenceDialog } from "@/components/app/EvidenceDialog"
import { EvidenceDrawer } from "@/components/app/EvidenceDrawer"
import { Progress } from "@/components/ui/progress"
import { ExternalLink, LinkIcon } from "lucide-react"

interface ClauseCardProps {
  clause: any
}

export function ClauseCard({ clause }: ClauseCardProps) {
  const [showAnchors, setShowAnchors] = useState(false)
  const [showEvidence, setShowEvidence] = useState(false)

  const getTagColor = (tag: string) => {
    const colors: Record<string, string> = {
      Fees: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      Penalties: "bg-red-500/10 text-red-400 border-red-500/20",
      "Lock-in": "bg-orange-500/10 text-orange-400 border-orange-500/20",
      Arbitration: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      "Auto-renewal": "bg-green-500/10 text-green-400 border-green-500/20",
      Termination: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      Notice: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      "Governing law": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    }
    return colors[tag] || "bg-gray-500/10 text-gray-400 border-gray-500/20"
  }

  const confidencePercentage = Math.round(clause.confidence * 100)

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-lg">{clause.title}</CardTitle>
              <div className="flex flex-wrap gap-2">
                {clause.tags.map((tag: string) => (
                  <Badge key={tag} className={getTagColor(tag)}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Confidence</div>
                <div className="text-sm font-medium">{confidencePercentage}%</div>
              </div>
              <Progress value={confidencePercentage} className="w-16 h-2" />
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <h4 className="font-medium mb-2 text-sm text-muted-foreground">Clause Extract</h4>
              <ScrollArea className="h-32 w-full rounded border p-3">
                <p className="text-sm leading-relaxed">
                  <mark className="bg-yellow-500/20 text-foreground px-1 py-0.5 rounded font-medium">
                    {clause.extract}
                  </mark>
                </p>
              </ScrollArea>
            </div>

            <div className="space-y-3">
              <Accordion type="single" collapsible>
                <AccordionItem value="annotations" className="border-none">
                  <AccordionTrigger className="text-sm py-2">Annotations</AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <div>
                      <h5 className="text-xs font-medium text-muted-foreground mb-1">What this means in practice</h5>
                      <p className="text-xs leading-relaxed">{clause.whatItMeans}</p>
                    </div>
                    <div>
                      <h5 className="text-xs font-medium text-muted-foreground mb-1">Why this matters</h5>
                      <p className="text-xs leading-relaxed">{clause.whyItMatters}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t">
            <Button variant="outline" size="sm" onClick={() => setShowAnchors(true)}>
              <ExternalLink className="h-3 w-3 mr-1" />
              View Anchors
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowEvidence(true)}>
              <LinkIcon className="h-3 w-3 mr-1" />
              Evidence Links
            </Button>
          </div>
        </CardContent>
      </Card>

      <EvidenceDialog
        anchor={showAnchors ? { ...clause.anchors, title: clause.title, clauseId: clause.clauseId } : null}
        onClose={() => setShowAnchors(false)}
      />

      <EvidenceDrawer
        evidence={showEvidence ? clause.evidence : null}
        title={clause.title}
        onClose={() => setShowEvidence(false)}
      />
    </>
  )
}
