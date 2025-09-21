"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useDocumentStore } from "@/src/stores/documentStore"

export default function DocumentPage() {
  const router = useRouter()
  const { currentDocument } = useDocumentStore()

  useEffect(() => {
    if (currentDocument) {
      router.push(`/analysis/${currentDocument.id}`)
    } else {
      router.push("/upload")
    }
  }, [currentDocument, router])

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        <p className="text-muted-foreground">Redirecting to document analysis...</p>
      </div>
    </div>
  )
}
