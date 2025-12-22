"use client"

import type React from "react"

import { useState } from "react"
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
  Pin,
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
  reactions?: { emoji: string; count: number }[]
  isPinned?: boolean
}

interface Member {
  id: string
  name: string
  avatar: string
  major?: string
  online: boolean
}

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "SmartScholar42",
    avatar: "🎓",
    message: "Hey everyone! Anyone down to study for the midterm together?",
    timestamp: "10:30 AM",
    reactions: [
      { emoji: "👍", count: 5 },
      { emoji: "🔥", count: 2 },
    ],
    isPinned: true,
  },
  {
    id: "2",
    sender: "QuickLearner89",
    avatar: "📚",
    message: "I'm in! When were you thinking?",
    timestamp: "10:32 AM",
  },
  {
    id: "3",
    sender: "BrightGaucho123",
    avatar: "⚡",
    message: "Same here. Maybe Thursday evening?",
    timestamp: "10:35 AM",
    reactions: [{ emoji: "👍", count: 3 }],
  },
  {
    id: "4",
    sender: "CodeNinja456",
    avatar: "🧑‍💻",
    message: "Does anyone have notes from last week's lecture? I missed it.",
    timestamp: "11:15 AM",
  },
]

const mockMembers: Member[] = [
  { id: "1", name: "SmartScholar42", avatar: "🎓", major: "Computer Science", online: true },
  { id: "2", name: "QuickLearner89", avatar: "📚", major: "Computer Science", online: true },
  { id: "3", name: "BrightGaucho123", avatar: "⚡", major: "Math", online: false },
  { id: "4", name: "CodeNinja456", avatar: "🧑‍💻", major: "Computer Science", online: true },
  { id: "5", name: "SwiftStudent99", avatar: "🌟", online: false },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [showMembers, setShowMembers] = useState(false)

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: "You",
        avatar: "👤",
        message: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages([...messages, message])
      setNewMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const pinnedMessages = messages.filter((m) => m.isPinned)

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
                  CMPSC 130A
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">23 members</p>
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
                  <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="size-4 text-muted-foreground" />
                      <span className="text-muted-foreground">MWF</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="size-4 text-muted-foreground" />
                      <span className="text-muted-foreground">10:00-10:50 AM</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-muted-foreground px-2">
                      Online ({mockMembers.filter((m) => m.online).length})
                    </h3>
                    {mockMembers
                      .filter((m) => m.online)
                      .map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                        >
                          <div className="relative">
                            <div className="size-10 rounded-full bg-muted flex items-center justify-center text-lg">
                              {member.avatar}
                            </div>
                            <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-card" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{member.name}</p>
                            {member.major && <p className="text-xs text-muted-foreground truncate">{member.major}</p>}
                          </div>
                        </div>
                      ))}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-muted-foreground px-2">
                      Offline ({mockMembers.filter((m) => !m.online).length})
                    </h3>
                    {mockMembers
                      .filter((m) => !m.online)
                      .map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors opacity-60"
                        >
                          <div className="size-10 rounded-full bg-muted flex items-center justify-center text-lg">
                            {member.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{member.name}</p>
                            {member.major && <p className="text-xs text-muted-foreground truncate">{member.major}</p>}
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

      {/* Pinned messages */}
      {pinnedMessages.length > 0 && (
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <div className="container mx-auto">
            <div className="flex items-start gap-3">
              <Pin className="size-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-xs font-semibold text-muted-foreground">Pinned</p>
                <p className="text-sm leading-relaxed">{pinnedMessages[0].message}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6 space-y-6 max-w-4xl">
          {messages.map((message) => (
            <div key={message.id} className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="size-10 rounded-full bg-muted flex items-center justify-center text-lg flex-shrink-0">
                  {message.avatar}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-semibold">{message.sender}</span>
                    <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                  </div>
                  <Card className="p-3 bg-card">
                    <p className="text-sm leading-relaxed break-words">{message.message}</p>
                  </Card>
                  {message.reactions && message.reactions.length > 0 && (
                    <div className="flex items-center gap-1 pt-1">
                      {message.reactions.map((reaction, idx) => (
                        <button
                          key={idx}
                          className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors text-xs"
                        >
                          <span>{reaction.emoji}</span>
                          <span className="text-muted-foreground">{reaction.count}</span>
                        </button>
                      ))}
                      <button className="size-6 rounded-full bg-muted hover:bg-muted/80 transition-colors flex items-center justify-center">
                        <Smile className="size-3 text-muted-foreground" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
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
                onClick={() => {
                  /* Add emoji picker */
                }}
              >
                <Smile className="size-4 text-muted-foreground" />
              </Button>
            </div>
            <Button onClick={handleSendMessage} size="icon" className="size-11 flex-shrink-0">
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
            href="/chat/1"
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
