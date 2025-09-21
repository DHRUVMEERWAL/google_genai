"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { Upload, FileText, CheckCircle, AlertCircle, History, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { documentTypes, type DocumentType, mockDataByType } from "@/src/mocks/documentTypes"
import { useDocumentStore } from "@/src/stores/documentStore"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function UploadPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)
  const [selectedDocType, setSelectedDocType] = useState<DocumentType | null>(null)
  const [showDocTypeSelection, setShowDocTypeSelection] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const { toast } = useToast()
  const router = useRouter()
  const { documents, addDocument, setCurrentDocument, deleteDocument } = useDocumentStore()

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    handleFiles(files)
  }, [])

  const handleFiles = async (files: File[]) => {
    if (files.length === 0) return

    const file = files[0]
    const validTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ]

    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF, Word document, or text file.",
        variant: "destructive",
      })
      return
    }

    setUploadedFile(file)
    setShowDocTypeSelection(true)
  }

  const handleDocTypeSelect = (docType: DocumentType) => {
    if (!uploadedFile) return

    setSelectedDocType(docType)
    setShowDocTypeSelection(false)
    setIsUploading(true)
    setUploadProgress(0)

    const documentId = addDocument({
      name: uploadedFile.name,
      type: docType,
      size: uploadedFile.size,
      status: "processing",
    })

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setUploadComplete(true)

          const mockData = mockDataByType[docType]
          useDocumentStore.getState().updateDocument(documentId, {
            status: "completed",
            analysis: {
              summary: "Document analysis completed",
              keyTerms: mockData.keyTerms,
              risks: mockData.risks,
              clauses: mockData.clauses || [],
            },
          })

          toast({
            title: "Document uploaded successfully",
            description: `Your ${documentTypes.find((dt) => dt.id === docType)?.name} document has been analyzed and is ready for review.`,
          })
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleViewAnalysis = () => {
    const currentDoc = useDocumentStore.getState().currentDocument
    if (currentDoc) {
      router.push(`/analysis/${currentDoc.id}`)
    }
  }

  const handleSelectDocument = (documentId: string) => {
    setCurrentDocument(documentId)
    router.push(`/analysis/${documentId}`)
  }

  const handleDeleteDocument = (documentId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteDocument(documentId)
    toast({
      title: "Document deleted",
      description: "The document has been removed from your history.",
    })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Legal Document Analysis</h1>
        <p className="text-muted-foreground">
          Upload your contract or legal document for AI-powered analysis and annotation
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {showDocTypeSelection && (
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Select Document Type</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Choose the type of document you're uploading for specialized analysis
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-3">
                  {documentTypes.map((docType) => (
                    <Button
                      key={docType.id}
                      variant="outline"
                      className={`h-auto p-4 flex flex-col items-center gap-2 hover:${docType.color.replace("bg-", "bg-").replace("/10", "/20")}`}
                      onClick={() => handleDocTypeSelect(docType.id)}
                    >
                      <span className="text-2xl">{docType.icon}</span>
                      <div className="text-center">
                        <div className="font-medium">{docType.name}</div>
                        <div className="text-xs text-muted-foreground">{docType.description}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Document Upload
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!uploadComplete ? (
                <div className="space-y-6">
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      isDragging
                        ? "border-primary bg-primary/5"
                        : "border-muted-foreground/25 hover:border-muted-foreground/50"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <div className="space-y-4">
                      <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                        <FileText className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-lg font-medium">Drop your document here</p>
                        <p className="text-sm text-muted-foreground">or click to browse files</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        id="file-upload"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={handleFileSelect}
                      />
                      <Button asChild variant="outline">
                        <label htmlFor="file-upload" className="cursor-pointer">
                          Choose File
                        </label>
                      </Button>
                    </div>
                  </div>

                  {isUploading && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Uploading and analyzing...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} />
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    <p className="font-medium mb-1">Supported formats:</p>
                    <p>PDF, Word documents (.doc, .docx), Plain text (.txt)</p>
                    <p className="mt-2">Maximum file size: 10MB</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Document Ready for Analysis</h3>
                    <p className="text-muted-foreground">
                      Your {selectedDocType && documentTypes.find((dt) => dt.id === selectedDocType)?.name} document has
                      been processed and annotated. Click below to view the analysis.
                    </p>
                  </div>
                  <div className="flex gap-3 justify-center">
                    <Button onClick={handleViewAnalysis} size="lg">
                      View Analysis
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Document History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {documents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No documents uploaded yet</p>
                </div>
              ) : (
                <ScrollArea className="h-96">
                  <div className="space-y-3">
                    {documents.map((doc) => {
                      const docType = documentTypes.find((dt) => dt.id === doc.type)
                      return (
                        <div
                          key={doc.id}
                          className="p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors group"
                          onClick={() => handleSelectDocument(doc.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-2 flex-1 min-w-0">
                              <span className="text-lg flex-shrink-0">{docType?.icon}</span>
                              <div className="min-w-0 flex-1">
                                <p className="font-medium text-sm truncate">{doc.name}</p>
                                <p className="text-xs text-muted-foreground">{docType?.name}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="secondary" className="text-xs">
                                    {doc.status}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">
                                    {doc.uploadDate instanceof Date
                                      ? doc.uploadDate.toLocaleDateString()
                                      : new Date(doc.uploadDate).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={(e) => handleDeleteDocument(doc.id, e)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                How it works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-primary">1</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Document Processing</p>
                  <p className="text-xs text-muted-foreground">AI analyzes your document structure and content</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-primary">2</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Smart Annotation</p>
                  <p className="text-xs text-muted-foreground">
                    Key clauses are identified and annotated with explanations
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-primary">3</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Risk Assessment</p>
                  <p className="text-xs text-muted-foreground">Potential risks and important terms are highlighted</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
