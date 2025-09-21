import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Navigation } from "@/components/app/Navigation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Evidence Pack (Demo) - Legal Document Analysis",
  description: "Professional legal document analysis with risk assessment and clause annotation",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Navigation />
        <main className="container mx-auto px-4 py-6">{children}</main>
        <Toaster />
      </body>
    </html>
  )
}
