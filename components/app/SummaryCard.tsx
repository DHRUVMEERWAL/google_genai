"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Progress } from "@/components/ui/progress"
import { laySummary } from "@/src/mocks/data"
import { AlertTriangle, CheckCircle, Clock, Target } from "lucide-react"

export function SummaryCard() {
  const confidencePercentage = Math.round(laySummary.confidence * 100)
  const isLowConfidence = laySummary.confidence < 0.6

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Lay Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2 text-sm text-muted-foreground">What it means</h4>
            <p className="text-sm leading-relaxed">{laySummary.whatItMeans}</p>
          </div>

          <div>
            <h4 className="font-medium mb-2 text-sm text-muted-foreground">Concrete risks</h4>
            <p className="text-sm leading-relaxed">{laySummary.concreteRisks}</p>
          </div>

          <div>
            <h4 className="font-medium mb-2 text-sm text-muted-foreground">Likely outcomes</h4>
            <p className="text-sm leading-relaxed">{laySummary.likelyOutcomes}</p>
          </div>

          <div>
            <h4 className="font-medium mb-2 text-sm text-muted-foreground">Recommended next steps</h4>
            <ul className="space-y-1">
              {laySummary.nextSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Confidence Assessment
            </span>
            <Badge variant={isLowConfidence ? "destructive" : "default"}>{confidencePercentage}%</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Analysis Confidence</span>
              <span>{confidencePercentage}%</span>
            </div>
            <Progress value={confidencePercentage} className="h-2" />
          </div>

          {isLowConfidence && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Low confidence score detected. Consider additional review or expert consultation.
              </AlertDescription>
            </Alert>
          )}

          <Accordion type="single" collapsible>
            <AccordionItem value="assumptions">
              <AccordionTrigger className="text-sm">Analysis Assumptions</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-1">
                  {laySummary.assumptions.map((assumption, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      • {assumption}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}
