"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Copy, Hash, FileText, MapPin, LinkIcon } from "lucide-react"

interface EvidenceDrawerProps {
  evidence: any[] | null
  title: string
  onClose: () => void
}

export function EvidenceDrawer({ evidence, title, onClose }: EvidenceDrawerProps) {
  const { toast } = useToast()

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: `${label} has been copied to your clipboard.`,
    })
  }

  const getEvidenceIcon = (type: string) => {
    switch (type) {
      case "hash":
        return <Hash className="h-4 w-4" />
      case "page":
        return <FileText className="h-4 w-4" />
      case "para":
        return <MapPin className="h-4 w-4" />
      case "clause":
        return <LinkIcon className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getEvidenceLabel = (type: string) => {
    switch (type) {
      case "hash":
        return "Document Hash"
      case "page":
        return "Page Reference"
      case "para":
        return "Paragraph"
      case "clause":
        return "Clause ID"
      default:
        return "Evidence"
    }
  }

  if (!evidence) return null

  return (
    <Sheet open={!!evidence} onOpenChange={() => onClose()}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <LinkIcon className="h-5 w-5" />
            Evidence Links: {title}
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4 mt-6">
          <p className="text-sm text-muted-foreground">All evidence sources and references for this clause:</p>

          <div className="space-y-3">
            {evidence.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-muted-foreground">{getEvidenceIcon(item.type)}</div>
                  <div>
                    <div className="text-sm font-medium">{getEvidenceLabel(item.type)}</div>
                    <div className="text-xs text-muted-foreground">
                      {item.type === "hash" ? "Document verification" : "Source reference"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {item.value}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(item.value, getEvidenceLabel(item.type))}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium mb-2">External Sources</h4>
            <div className="space-y-2">
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-sm">Legal Database Reference</div>
                <div className="text-xs text-muted-foreground">Placeholder for external legal database links</div>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-sm">Case Law Citations</div>
                <div className="text-xs text-muted-foreground">Placeholder for relevant case law references</div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
