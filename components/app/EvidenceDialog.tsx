"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { documentMeta } from "@/src/mocks/data"
import { Copy, Hash, FileText, MapPin } from "lucide-react"

interface EvidenceDialogProps {
  anchor: any
  onClose: () => void
}

export function EvidenceDialog({ anchor, onClose }: EvidenceDialogProps) {
  const { toast } = useToast()

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: `${label} has been copied to your clipboard.`,
    })
  }

  if (!anchor) return null

  return (
    <Dialog open={!!anchor} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Evidence Anchor: {anchor.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Document Hash</span>
              </div>
              <div className="flex items-center gap-2">
                <code className="text-xs font-mono">{documentMeta.hashSha256}</code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(documentMeta.hashSha256, "Document hash")}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Page</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{anchor.page}</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(anchor.page.toString(), "Page number")}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Paragraph</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{anchor.paragraph}</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(anchor.paragraph, "Paragraph reference")}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Clause ID</span>
              </div>
              <div className="flex items-center gap-2">
                <code className="text-xs font-mono">{anchor.clauseId}</code>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(anchor.clauseId, "Clause ID")}>
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
