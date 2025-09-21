"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { useDocumentStore } from "@/src/stores/documentStore"
import { documentTypes } from "@/src/mocks/documentTypes"
import { FileText, Upload } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()
  const { currentDocument } = useDocumentStore()

  const getBreadcrumbItems = () => {
    if (pathname.startsWith("/analysis/")) return ["Document Analysis"]
    if (pathname === "/upload") return ["Upload Document"]
    return ["Dashboard"]
  }

  const isAnalysisPage = pathname.startsWith("/analysis/")

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-6 w-6 text-primary" />
              <Link href="/upload" className="text-xl font-semibold hover:text-primary transition-colors">
                Legal Document Analyzer
              </Link>
            </div>
            {isAnalysisPage && currentDocument && (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {currentDocument.id.substring(0, 8)}...
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {documentTypes.find((dt) => dt.id === currentDocument.type)?.name}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {!pathname.startsWith("/upload") && (
              <Link href="/upload">
                <Badge variant="outline" className="hover:bg-primary/10 transition-colors cursor-pointer">
                  <Upload className="h-3 w-3 mr-1" />
                  Upload Document
                </Badge>
              </Link>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pb-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/upload">Legal Analysis</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{getBreadcrumbItems()[0]}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
    </header>
  )
}
