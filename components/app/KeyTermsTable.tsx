"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EvidenceDialog } from "@/components/app/EvidenceDialog"
import { Search, FileText, ExternalLink } from "lucide-react"

interface KeyTerm {
  key: string
  value: string
  impactTag: string
  anchors: { page: number; paragraph: string; clauseId: string }
}

interface KeyTermsTableProps {
  keyTerms?: KeyTerm[]
}

export function KeyTermsTable({ keyTerms: propKeyTerms }: KeyTermsTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAnchor, setSelectedAnchor] = useState<any>(null)

  const defaultKeyTerms = [
    {
      key: "Monthly Rent",
      value: "₹25,000",
      impactTag: "Fees",
      anchors: { page: 3, paragraph: "2(b)", clauseId: "rent-amount" },
    },
    {
      key: "Security Deposit",
      value: "₹75,000 (3 months)",
      impactTag: "Fees",
      anchors: { page: 3, paragraph: "2(c)", clauseId: "deposit" },
    },
    {
      key: "Lock-in Period",
      value: "6 months",
      impactTag: "Lock-in",
      anchors: { page: 4, paragraph: "3(a)", clauseId: "lock-in" },
    },
  ]

  const keyTerms = propKeyTerms || defaultKeyTerms

  const filteredTerms = keyTerms.filter(
    (term) =>
      term.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.value.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getImpactColor = (tag: string) => {
    const colors: Record<string, string> = {
      Fees: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      Penalties: "bg-red-500/10 text-red-400 border-red-500/20",
      "Lock-in": "bg-orange-500/10 text-orange-400 border-orange-500/20",
      Arbitration: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      "Auto-renewal": "bg-green-500/10 text-green-400 border-green-500/20",
      Termination: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      Notice: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      "Governing law": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      Payment: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      Timeline: "bg-violet-500/10 text-violet-400 border-violet-500/20",
      Coverage: "bg-teal-500/10 text-teal-400 border-teal-500/20",
      Deductible: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      Exclusions: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    }
    return colors[tag] || "bg-gray-500/10 text-gray-400 border-gray-500/20"
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Key Terms
          </CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Term</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Impact</TableHead>
                <TableHead>Evidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTerms.map((term, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{term.key}</TableCell>
                  <TableCell>{term.value}</TableCell>
                  <TableCell>
                    <Badge className={getImpactColor(term.impactTag)}>{term.impactTag}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setSelectedAnchor({
                          ...term.anchors,
                          clauseId: term.anchors.clauseId,
                          title: term.key,
                        })
                      }
                      className="h-8 px-2"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      p.{term.anchors.page}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <EvidenceDialog anchor={selectedAnchor} onClose={() => setSelectedAnchor(null)} />
    </>
  )
}
