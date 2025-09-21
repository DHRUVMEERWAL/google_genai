"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useDocumentStore } from "@/src/stores/documentStore"
import { SummaryCard } from "@/components/app/SummaryCard"
import { KeyTermsTable } from "@/components/app/KeyTermsTable"
import { RisksCard } from "@/components/app/RisksCard"
import { ClausesHeader } from "@/components/app/ClausesHeader"
import { ClausesList } from "@/components/app/ClausesList"
import { DocumentAnnotation } from "@/components/app/DocumentAnnotation"
import { ChatInterface } from "@/components/app/ChatInterface"
import { documentTypes, mockDataByType } from "@/src/mocks/documentTypes"
import { FileText, Calendar, Hash } from "lucide-react"

export default function AnalysisPage() {
  const params = useParams()
  const documentId = params.documentId as string
  const { currentDocument, setCurrentDocument } = useDocumentStore()
  const [selectedText, setSelectedText] = useState<string>("")
  const [showChat, setShowChat] = useState(false)

  useEffect(() => {
    if (documentId) {
      setCurrentDocument(documentId)
    }
  }, [documentId, setCurrentDocument])

  if (!currentDocument) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
          <div>
            <h3 className="text-lg font-medium">Document not found</h3>
            <p className="text-muted-foreground">The requested document could not be loaded.</p>
          </div>
        </div>
      </div>
    )
  }

  const docType = documentTypes.find((dt) => dt.id === currentDocument.type)
  const mockData = mockDataByType[currentDocument.type]

  const handleTextSelection = (text: string) => {
    setSelectedText(text)
    setShowChat(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{docType?.icon}</span>
            <div>
              <h1 className="text-3xl font-bold">{currentDocument.name}</h1>
              <p className="text-muted-foreground">{docType?.name} Analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {currentDocument.uploadDate instanceof Date
                ? currentDocument.uploadDate.toLocaleDateString()
                : new Date(currentDocument.uploadDate).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1">
              <Hash className="h-4 w-4" />
              {currentDocument.id}
            </div>
            <Badge variant="secondary">{currentDocument.status}</Badge>
          </div>
        </div>
      </div>

      <Tabs defaultValue="summary" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="clauses">Annotated Clauses</TabsTrigger>
          <TabsTrigger value="document">Annotated Document</TabsTrigger>
          <TabsTrigger value="chat">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-6">
              <SummaryCard />
            </div>
            <div className="space-y-6">
              <KeyTermsTable keyTerms={mockData.keyTerms} />
              <RisksCard risks={mockData.risks} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="clauses" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ClausesHeader />
              <div className="mt-6">
                <ClausesList />
              </div>
            </div>
            <div className="space-y-4">
              <div className="sticky top-6">
                <div className="bg-card border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Clause Categories</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Payment Terms</span>
                      <span className="text-muted-foreground">3</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Liability</span>
                      <span className="text-muted-foreground">2</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Termination</span>
                      <span className="text-muted-foreground">4</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Intellectual Property</span>
                      <span className="text-muted-foreground">1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="document" className="space-y-6">
          <DocumentAnnotation onTextSelect={handleTextSelection} />
        </TabsContent>

        <TabsContent value="chat" className="space-y-6">
          <ChatInterface
            documentId={currentDocument.id}
            selectedText={selectedText}
            onClearSelection={() => {
              setSelectedText("")
              setShowChat(false)
            }}
          />
        </TabsContent>
      </Tabs>

      {showChat && selectedText && (
        <div
          className="fixed z-50 bg-card border rounded-lg shadow-xl w-96"
          style={{
            bottom: 20,
            right: 20,
            maxHeight: Math.min(500, window.innerHeight - 80),
            maxWidth: "calc(100vw - 40px)",
          }}
        >
          <ChatInterface
            documentId={currentDocument.id}
            selectedText={selectedText}
            onClearSelection={() => {
              setSelectedText("")
              setShowChat(false)
            }}
            compact
          />
        </div>
      )}
    </div>
  )
}
