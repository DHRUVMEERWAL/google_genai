"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, ExternalLink } from "lucide-react"

interface Risk {
  title: string
  description: string
  likelihood: string
  impact: string
  confidence: number
  assumptions?: string[]
}

interface RisksCardProps {
  risks?: Risk[]
}

export function RisksCard({ risks: propRisks }: RisksCardProps) {
  const defaultRisks = [
    {
      title: "Late Fee Exposure",
      description: "Daily late fee after 5-day grace period.",
      likelihood: "Medium",
      impact: "₹2,500–₹5,000/month",
      confidence: 0.78,
      assumptions: ["No fee cap in local practice"],
    },
    {
      title: "Lock-in Exit Penalty",
      description: "Two months' rent if vacated during lock-in.",
      likelihood: "Low",
      impact: "₹50,000",
      confidence: 0.9,
      assumptions: ["No negotiated waiver"],
    },
  ]

  const risks = propRisks || defaultRisks

  const getLikelihoodColor = (likelihood: string) => {
    switch (likelihood.toLowerCase()) {
      case "high":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      case "medium":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20"
      case "low":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Risk Synopsis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {risks.map((risk, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="font-medium">{risk.title}</h4>
                <p className="text-sm text-muted-foreground">{risk.description}</p>
              </div>
              <div className="flex gap-2">
                <Badge className={getLikelihoodColor(risk.likelihood)}>{risk.likelihood}</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Impact:</span>
                <span className="font-medium">{risk.impact}</span>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Confidence:</span>
                  <span>{Math.round(risk.confidence * 100)}%</span>
                </div>
                <Progress value={risk.confidence * 100} className="h-1" />
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="text-xs text-muted-foreground">
                  {risk.assumptions && `Assumptions: ${risk.assumptions.join(", ")}`}
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/clauses">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    See clause
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
