"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, MessageCircle, Clock, Calendar, Plus, Home, Settings } from "lucide-react"

interface ClassData {
  id: string
  code: string
  name: string
  section: string
  days: string
  time: string
  classmateCount: number
  hasChatGroup: boolean
}

const mockClasses: ClassData[] = [
  {
    id: "1",
    code: "CMPSC 130A",
    name: "Data Structures and Algorithms I",
    section: "Lec 1",
    days: "MWF",
    time: "10:00-10:50 AM",
    classmateCount: 23,
    hasChatGroup: true,
  },
  {
    id: "2",
    code: "MATH 4B",
    name: "Differential Equations",
    section: "Lec 2",
    days: "TR",
    time: "2:00-3:15 PM",
    classmateCount: 15,
    hasChatGroup: true,
  },
  {
    id: "3",
    code: "ECON 10A",
    name: "Intermediate Microeconomics",
    section: "Lec 3",
    days: "MWF",
    time: "1:00-1:50 PM",
    classmateCount: 8,
    hasChatGroup: false,
  },
]

export default function ClassesPage() {
  const [selectedTab, setSelectedTab] = useState("all")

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
                <div className="text-2xl font-bold">{mockClasses.length}</div>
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
                <div className="text-2xl font-bold">{mockClasses.reduce((sum, c) => sum + c.classmateCount, 0)}</div>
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
                <div className="text-2xl font-bold">{mockClasses.filter((c) => c.hasChatGroup).length}</div>
                <div className="text-sm text-muted-foreground">Active chats</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs for filtering */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All classes</TabsTrigger>
            <TabsTrigger value="active">Active chats</TabsTrigger>
            <TabsTrigger value="today">Today</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {mockClasses.map((classData) => (
              <Card key={classData.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="font-mono font-semibold text-sm">
                          {classData.code}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {classData.section}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg leading-tight">{classData.name}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="size-4" />
                          <span>{classData.days}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="size-4" />
                          <span>{classData.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="size-4" />
                          <span>{classData.classmateCount} classmates</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {classData.hasChatGroup ? (
                      <Button asChild>
                        <Link href={`/chat/${classData.id}`}>
                          <MessageCircle className="mr-2 size-4" />
                          Open chat
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild>
                        <Link href={`/chat/${classData.id}`}>
                          <Plus className="mr-2 size-4" />
                          Create group chat
                        </Link>
                      </Button>
                    )}
                    <Button variant="outline" asChild className="bg-transparent">
                      <Link href={`/classes/${classData.id}`}>View details</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            {mockClasses
              .filter((c) => c.hasChatGroup)
              .map((classData) => (
                <Card key={classData.id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="font-mono font-semibold text-sm">
                            {classData.code}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {classData.section}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-lg leading-tight">{classData.name}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Users className="size-4" />
                            <span>{classData.classmateCount} classmates</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button asChild className="w-full sm:w-auto">
                      <Link href={`/chat/${classData.id}`}>
                        <MessageCircle className="mr-2 size-4" />
                        Open chat
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="today" className="space-y-4">
            {mockClasses
              .filter((c) => c.days.includes("M") || c.days.includes("W") || c.days.includes("F"))
              .map((classData) => (
                <Card key={classData.id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="font-mono font-semibold text-sm">
                            {classData.code}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {classData.section}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-lg leading-tight">{classData.name}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Clock className="size-4" />
                            <span>{classData.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {classData.hasChatGroup && (
                      <Button asChild className="w-full sm:w-auto">
                        <Link href={`/chat/${classData.id}`}>
                          <MessageCircle className="mr-2 size-4" />
                          Open chat
                        </Link>
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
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
            href="/chat/1"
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
