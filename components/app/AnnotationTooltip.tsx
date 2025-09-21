"use client"

import type React from "react"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Info, AlertCircle } from "lucide-react"

interface AnnotationTooltipProps {
  annotation: {
    id: string
    type: string
    tags: string[]
    title: string
    summary: string
    details: string
    riskLevel: string
  }
  children: React.ReactNode
}

export function AnnotationTooltip({ annotation, children }: AnnotationTooltipProps) {
  const getIcon = () => {
    switch (annotation.type) {
      case "critical":
        return <AlertTriangle className="h-3 w-3 text-red-500" />
      case "warning":
        return <AlertCircle className="h-3 w-3 text-yellow-500" />
      case "info":
        return <Info className="h-3 w-3 text-blue-500" />
      default:
        return <Info className="h-3 w-3 text-gray-500" />
    }
  }

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "low":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  return (
    <TooltipProvider>
      <Tooltip delayDuration={300}>
        <TooltipTrigger asChild>
          <span className="relative inline-block cursor-help">{children}</span>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          className="max-w-sm p-4 space-y-2 z-50"
          sideOffset={12}
          avoidCollisions={true}
          collisionPadding={16}
        >
          <div className="flex items-start gap-2">
            {getIcon()}
            <div className="flex-1">
              <h4 className="font-medium text-sm">{annotation.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{annotation.summary}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Badge className={`text-xs ${getRiskBadgeColor(annotation.riskLevel)}`}>{annotation.riskLevel} risk</Badge>
          </div>

          <p className="text-xs leading-relaxed">{annotation.details}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
