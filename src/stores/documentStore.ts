"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { DocumentType } from "@/src/mocks/documentTypes"

export interface UploadedDocument {
  id: string
  name: string
  type: DocumentType
  uploadDate: Date
  size: number
  status: "processing" | "completed" | "error"
  analysis?: {
    summary: string
    keyTerms: any[]
    risks: any[]
    clauses: any[]
  }
}

interface DocumentStore {
  documents: UploadedDocument[]
  currentDocument: UploadedDocument | null
  addDocument: (document: Omit<UploadedDocument, "id" | "uploadDate">) => string
  setCurrentDocument: (documentId: string) => void
  updateDocument: (documentId: string, updates: Partial<UploadedDocument>) => void
  deleteDocument: (documentId: string) => void
}

export const useDocumentStore = create<DocumentStore>()(
  persist(
    (set, get) => ({
      documents: [],
      currentDocument: null,

      addDocument: (document) => {
        const id = `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        const newDocument: UploadedDocument = {
          ...document,
          id,
          uploadDate: new Date(),
        }

        set((state) => ({
          documents: [newDocument, ...state.documents],
          currentDocument: newDocument,
        }))

        return id
      },

      setCurrentDocument: (documentId) => {
        const document = get().documents.find((doc) => doc.id === documentId)
        if (document) {
          set({ currentDocument: document })
        }
      },

      updateDocument: (documentId, updates) => {
        set((state) => ({
          documents: state.documents.map((doc) => (doc.id === documentId ? { ...doc, ...updates } : doc)),
          currentDocument:
            state.currentDocument?.id === documentId ? { ...state.currentDocument, ...updates } : state.currentDocument,
        }))
      },

      deleteDocument: (documentId) => {
        set((state) => ({
          documents: state.documents.filter((doc) => doc.id !== documentId),
          currentDocument: state.currentDocument?.id === documentId ? null : state.currentDocument,
        }))
      },
    }),
    {
      name: "document-store",
      serialize: (state) => {
        return JSON.stringify({
          ...state,
          documents: state.documents.map((doc) => ({
            ...doc,
            uploadDate: doc.uploadDate.toISOString(),
          })),
          currentDocument: state.currentDocument
            ? {
                ...state.currentDocument,
                uploadDate: state.currentDocument.uploadDate.toISOString(),
              }
            : null,
        })
      },
      deserialize: (str) => {
        const state = JSON.parse(str)
        return {
          ...state,
          documents: state.documents.map((doc: any) => ({
            ...doc,
            uploadDate: new Date(doc.uploadDate),
          })),
          currentDocument: state.currentDocument
            ? {
                ...state.currentDocument,
                uploadDate: new Date(state.currentDocument.uploadDate),
              }
            : null,
        }
      },
    },
  ),
)
