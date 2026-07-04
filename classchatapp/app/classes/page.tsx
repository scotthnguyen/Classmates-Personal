"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, MessageCircle, Clock, Calendar, Plus, Home, Settings } from "lucide-react"

interface ClassData {
  id: string
  courseCode: string
  section: string | null
  days: string | null
  time: string | null
  chatRoomId: string | null
  classmateCount: number
}

const DAYS_TODAY: Record<number, string[]> = {
  0: ["SUN"],
  1: ["M"],
  2: ["T"],
  3: ["W"],
  4: ["R"],
  5: ["F"],
  6: ["SAT"],
}

function isTodayClass(days: string | null): boolean {
  if (!days) return false
  const todayLetters = DAYS_TODAY[new Date().getDay()] ?? []
  return todayLetters.some((l) => days.includes(l))
}

export default function ClassesPage() {
  const [classes, setClasses] = useState<ClassData[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState("all")

  useEffect(() => {
    fetch("/api/classes")
      .then((r) => r.json())
      .then((data) => setClasses(data.classes ?? []))
      .finally(() => setLoading(false))
  }, [])

  const activeChats = classes.filter((c) => c.chatRoomId)
  const todayClasses = classes.filter((c) => isTodayClass(c.days))

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="size-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">ClassMates</span>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/settings">
              <Settings className="size-5" />
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page header */}
        <div className="space-y-2 mb-8">
          <h1 className="text-3xl font-bold">Your classes</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Connect with classmates and join group chats for each of your courses
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="size-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{loading ? "—" : classes.length}</div>
                <div className="text-sm text-muted-foreground">Classes</div>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="size-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {loading ? "—" : classes.reduce((sum, c) => sum + c.classmateCount, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Classmates</div>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageCircle className="size-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{loading ? "—" : activeChats.length}</div>
                <div className="text-sm text-muted-foreground">Active chats</div>
              </div>
            </div>
          </Card>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : classes.length === 0 ? (
          <Card className="p-12 text-center space-y-4">
            <p className="text-muted-foreground text-lg">No classes yet.</p>
            <Button asChild>
              <Link href="/upload-schedule">
                <Plus className="mr-2 size-4" />
                Upload your schedule
              </Link>
            </Button>
          </Card>
        ) : (
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All classes</TabsTrigger>
              <TabsTrigger value="active">Active chats</TabsTrigger>
              <TabsTrigger value="today">Today</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {classes.map((cls) => (
                <ClassCard key={cls.id} cls={cls} />
              ))}
            </TabsContent>

            <TabsContent value="active" className="space-y-4">
              {activeChats.map((cls) => (
                <ClassCard key={cls.id} cls={cls} />
              ))}
            </TabsContent>

            <TabsContent value="today" className="space-y-4">
              {todayClasses.length === 0 ? (
                <p className="text-muted-foreground text-sm px-1">No classes scheduled for today.</p>
              ) : (
                todayClasses.map((cls) => <ClassCard key={cls.id} cls={cls} />)
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur-sm md:hidden z-50">
        <div className="grid grid-cols-4 h-16">
          <Link
            href="/classes"
            className="flex flex-col items-center justify-center gap-1 text-primary hover:bg-accent transition-colors"
          >
            <Home className="size-5" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link
            href="/classes"
            className="flex flex-col items-center justify-center gap-1 text-foreground hover:bg-accent transition-colors"
          >
            <Calendar className="size-5" />
            <span className="text-xs font-medium">Classes</span>
          </Link>
          <Link
            href="/classes"
            className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-accent transition-colors"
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

function ClassCard({ cls }: { cls: ClassData }) {
  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono font-semibold text-sm">
                {cls.courseCode}
              </Badge>
              {cls.section && (
                <Badge variant="secondary" className="text-xs">
                  {cls.section}
                </Badge>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {cls.days && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="size-4" />
                  <span>{cls.days}</span>
                </div>
              )}
              {cls.time && (
                <div className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  <span>{cls.time}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Users className="size-4" />
                <span>{cls.classmateCount} classmate{cls.classmateCount !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {cls.chatRoomId ? (
            <Button asChild>
              <Link href={`/chat/${cls.chatRoomId}`}>
                <MessageCircle className="mr-2 size-4" />
                Open chat
              </Link>
            </Button>
          ) : (
            <Button asChild>
              <Link href={`/chat/${cls.id}`}>
                <Plus className="mr-2 size-4" />
                Create group chat
              </Link>
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
