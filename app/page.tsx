"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, BarChart3, Search, History, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    router.push("/upload")
  }, [router])

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Legal Document Analysis</h1>
        <p className="text-xl text-muted-foreground">
          AI-powered contract analysis with intelligent annotations and risk assessment
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Upload New Document */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              Upload New Document
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Upload a contract or legal document for AI-powered analysis with smart annotations and risk assessment.
            </p>
            <Button asChild className="w-full">
              <Link href="/upload">
                <Upload className="h-4 w-4 mr-2" />
                Start Analysis
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Document History */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Document History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Access your previously uploaded documents and their analysis results.
            </p>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/upload">
                <History className="h-4 w-4 mr-2" />
                View History
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Features Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Badge variant="outline" className="w-fit">
                <FileText className="h-3 w-3 mr-1" />
                Smart Annotations
              </Badge>
              <p className="text-sm text-muted-foreground">
                Hover over highlighted text to see instant explanations and risk assessments
              </p>
            </div>
            <div className="space-y-2">
              <Badge variant="outline" className="w-fit">
                <BarChart3 className="h-3 w-3 mr-1" />
                Risk Analysis
              </Badge>
              <p className="text-sm text-muted-foreground">
                Automated identification of potential risks and important clauses
              </p>
            </div>
            <div className="space-y-2">
              <Badge variant="outline" className="w-fit">
                <MessageSquare className="h-3 w-3 mr-1" />
                AI Assistant
              </Badge>
              <p className="text-sm text-muted-foreground">
                Ask questions about specific clauses and get instant explanations
              </p>
            </div>
            <div className="space-y-2">
              <Badge variant="outline" className="w-fit">
                <Search className="h-3 w-3 mr-1" />
                Document Types
              </Badge>
              <p className="text-sm text-muted-foreground">
                Specialized analysis for property, contract, and insurance documents
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
