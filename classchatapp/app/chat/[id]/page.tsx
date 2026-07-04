"use client"

import type React from "react"
import { useState, useEffect, useRef, use } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  ArrowLeft,
  Send,
  Users,
  Smile,
  MoreVertical,
  BarChart3,
  Calendar,
  Clock,
  Home,
  MessageCircle,
} from "lucide-react"

interface Message {
  id: string
  sender: string
  avatar: string
  message: string
  timestamp: string
  userId: string
}

interface Member {
  id: string
  name: string
  avatar: string
  major?: string
}

interface ClassInfo {
  courseCode: string
  days: string | null
  time: string | null
}

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: chatRoomId } = use(params)

  const [messages, setMessages] = useState<Message[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [classInfo, setClassInfo] = useState<ClassInfo | null>(null)
  const [newMessage, setNewMessage] = useState("")
  const [showMembers, setShowMembers] = useState(false)
  const lastTimestampRef = useRef<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Initial load: messages + members
  useEffect(() => {
    fetch(`/api/chat/${chatRoomId}/messages`)
      .then((r) => r.json())
      .then((data) => {
        const msgs: Message[] = data.messages ?? []
        setMessages(msgs)
        if (msgs.length) lastTimestampRef.current = msgs[msgs.length - 1].timestamp
      })

    fetch(`/api/chat/${chatRoomId}/members`)
      .then((r) => r.json())
      .then((data) => {
        setMembers(data.members ?? [])
        setClassInfo(data.classInfo ?? null)
      })
  }, [chatRoomId])

  // Poll for new messages every 4 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      const since = lastTimestampRef.current
      const url = since
        ? `/api/chat/${chatRoomId}/messages?since=${encodeURIComponent(since)}`
        : `/api/chat/${chatRoomId}/messages`

      const data = await fetch(url).then((r) => r.json())
      const newMsgs: Message[] = data.messages ?? []

      if (newMsgs.length) {
        setMessages((prev) => [...prev, ...newMsgs])
        lastTimestampRef.current = newMsgs[newMsgs.length - 1].timestamp
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [chatRoomId])

  // Scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async () => {
    const content = newMessage.trim()
    if (!content) return

    setNewMessage("")

    const data = await fetch(`/api/chat/${chatRoomId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    }).then((r) => r.json())

    if (data.message) {
      setMessages((prev) => [...prev, data.message])
      lastTimestampRef.current = data.message.timestamp
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      void handleSendMessage()
    }
  }

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } catch {
      return iso
    }
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Chat header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild className="md:hidden">
              <Link href="/classes">
                <ArrowLeft className="size-5" />
              </Link>
            </Button>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono font-semibold">
                  {classInfo?.courseCode ?? "Chat"}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{members.length} member{members.length !== 1 ? "s" : ""}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sheet open={showMembers} onOpenChange={setShowMembers}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Users className="mr-2 size-4" />
                  <span className="hidden sm:inline">Members</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Class members</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {(classInfo?.days || classInfo?.time) && (
                    <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                      {classInfo.days && (
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="size-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{classInfo.days}</span>
                        </div>
                      )}
                      {classInfo.time && (
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="size-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{classInfo.time}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-muted-foreground px-2">
                      Members ({members.length})
                    </h3>
                    {members.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                      >
                        <div className="size-10 rounded-full bg-muted flex items-center justify-center text-lg">
                          {member.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{member.name}</p>
                          {member.major && (
                            <p className="text-xs text-muted-foreground truncate">{member.major}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="size-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-48">
                <div className="space-y-1">
                  <Button variant="ghost" className="w-full justify-start" size="sm" asChild>
                    <Link href="/polls/new">
                      <BarChart3 className="mr-2 size-4" />
                      Create poll
                    </Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    <Calendar className="mr-2 size-4" />
                    Schedule study time
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6 space-y-6 max-w-4xl">
          {messages.length === 0 && (
            <p className="text-center text-muted-foreground text-sm py-12">
              No messages yet. Say hi!
            </p>
          )}
          {messages.map((message) => (
            <div key={message.id} className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="size-10 rounded-full bg-muted flex items-center justify-center text-lg flex-shrink-0">
                  {message.avatar}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-semibold">{message.sender}</span>
                    <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
                  </div>
                  <Card className="p-3 bg-card">
                    <p className="text-sm leading-relaxed break-words">{message.message}</p>
                  </Card>
                </div>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Message input */}
      <div className="border-t border-border bg-card/50 backdrop-blur-sm pb-safe">
        <div className="container mx-auto px-4 py-4 max-w-4xl">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="pr-10 min-h-[44px]"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 bottom-1 size-8"
              >
                <Smile className="size-4 text-muted-foreground" />
              </Button>
            </div>
            <Button onClick={() => void handleSendMessage()} size="icon" className="size-11 flex-shrink-0">
              <Send className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="border-t border-border bg-card/95 backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-4 h-16">
          <Link
            href="/classes"
            className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-accent transition-colors"
          >
            <Home className="size-5" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link
            href="/classes"
            className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-accent transition-colors"
          >
            <Calendar className="size-5" />
            <span className="text-xs font-medium">Classes</span>
          </Link>
          <Link
            href="/classes"
            className="flex flex-col items-center justify-center gap-1 text-primary hover:bg-accent transition-colors"
          >
            <MessageCircle className="size-5" />
            <span className="text-xs font-medium">Chat</span>
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-accent transition-colors"
          >
            <Users className="size-5" />
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
