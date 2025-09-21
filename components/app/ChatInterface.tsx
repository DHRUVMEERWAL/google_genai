"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, X, Bot, User, Quote, ExternalLink } from "lucide-react"

interface ChatMessage {
  id: string
  type: "user" | "assistant"
  content: string
  selectedText?: string
  sources?: Array<{
    clause: string
    section: string
    confidence: number
  }>
  timestamp: Date
}

interface ChatInterfaceProps {
  documentId: string
  selectedText?: string
  onClearSelection?: () => void
  compact?: boolean
}

// Mock responses with sources
const getMockResponse = (query: string, selectedText?: string): Omit<ChatMessage, "id" | "timestamp"> => {
  const responses = [
    {
      content:
        "This clause establishes the payment terms and conditions. The 30-day payment period is standard for commercial contracts, but the 1.5% monthly late fee is relatively high compared to industry standards (typically 1-1.2%).",
      sources: [
        { clause: "Payment Terms", section: "Section 4.2", confidence: 95 },
        { clause: "Late Payment Penalties", section: "Section 4.3", confidence: 88 },
      ],
    },
    {
      content:
        "This termination clause allows either party to terminate with 30 days notice. However, it lacks specific provisions for termination for cause, which could be problematic if immediate termination is needed due to breach of contract.",
      sources: [
        { clause: "Termination Rights", section: "Section 8.1", confidence: 92 },
        { clause: "Notice Requirements", section: "Section 8.2", confidence: 85 },
      ],
    },
    {
      content:
        "The liability limitation clause caps damages at the contract value. This is a moderate limitation - some contracts cap at fees paid in the last 12 months. The exclusion of consequential damages is standard and enforceable in most jurisdictions.",
      sources: [
        { clause: "Limitation of Liability", section: "Section 9.1", confidence: 97 },
        { clause: "Consequential Damages", section: "Section 9.2", confidence: 90 },
      ],
    },
  ]

  return {
    type: "assistant",
    content: responses[Math.floor(Math.random() * responses.length)].content,
    sources: responses[Math.floor(Math.random() * responses.length)].sources,
  }
}

export function ChatInterface({ documentId, selectedText, onClearSelection, compact = false }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (selectedText && messages.length === 0) {
      // Auto-ask about selected text
      handleSendMessage(`What does this mean: "${selectedText}"`)
    }
  }, [selectedText])

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || input
    if (!text.trim()) return

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      type: "user",
      content: text,
      selectedText: selectedText,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate API delay
    setTimeout(() => {
      const response = getMockResponse(text, selectedText)
      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        timestamp: new Date(),
        ...response,
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card className={compact ? "h-full" : "h-[600px]"}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            AI Legal Assistant
          </CardTitle>
          {compact && onClearSelection && (
            <Button variant="ghost" size="sm" onClick={onClearSelection}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        {selectedText && (
          <div className="flex items-start gap-2 p-2 bg-muted/50 rounded-md">
            <Quote className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium">Selected text:</p>
              <p className="text-muted-foreground italic">"{selectedText}"</p>
            </div>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className={`${compact ? "h-48" : "h-96"} pr-4`} ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                <Bot className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>Ask me anything about this document!</p>
                <p className="text-xs mt-1">Try: "What are the key risks?" or "Explain this clause"</p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    {message.type === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  <div
                    className={`rounded-lg p-3 ${
                      message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    {message.selectedText && (
                      <div className="text-xs opacity-75 mb-2 italic">
                        Re: "{message.selectedText.substring(0, 50)}..."
                      </div>
                    )}
                    <p className="text-sm">{message.content}</p>
                    {message.sources && (
                      <div className="mt-3 space-y-2">
                        <p className="text-xs font-medium opacity-75">Sources:</p>
                        {message.sources.map((source, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <ExternalLink className="h-3 w-3" />
                              <span>
                                {source.clause} ({source.section})
                              </span>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {source.confidence}%
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about this document..."
            disabled={isLoading}
          />
          <Button onClick={() => handleSendMessage()} disabled={!input.trim() || isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
