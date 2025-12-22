"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, X, Plus, Calendar } from "lucide-react"

export default function NewPollPage() {
  const router = useRouter()
  const [question, setQuestion] = useState("")
  const [options, setOptions] = useState(["", ""])
  const [allowMultiple, setAllowMultiple] = useState(false)
  const [isPollForStudyTime, setIsPollForStudyTime] = useState(false)

  const handleAddOption = () => {
    setOptions([...options, ""])
  }

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index))
    }
  }

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  const handleCreatePoll = () => {
    // Validate and create poll
    if (question && options.every((opt) => opt.trim())) {
      router.push("/chat/1")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/chat/1">
              <ArrowLeft className="size-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Create a poll</h1>
            <p className="text-sm text-muted-foreground">Ask your classmates a question</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Poll question */}
          <Card className="p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="question">Poll question</Label>
              <Input
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What do you want to ask?"
                className="text-base"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="space-y-1">
                <Label htmlFor="studyTime" className="text-sm">
                  Schedule study time
                </Label>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Create a poll to find the best time for group study
                </p>
              </div>
              <Switch id="studyTime" checked={isPollForStudyTime} onCheckedChange={setIsPollForStudyTime} />
            </div>
          </Card>

          {/* Poll options */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <Label>Options</Label>
              {isPollForStudyTime && (
                <Button variant="ghost" size="sm" onClick={() => setIsPollForStudyTime(false)}>
                  <Calendar className="mr-2 size-4" />
                  Use custom options
                </Button>
              )}
            </div>

            {isPollForStudyTime ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Suggested times based on when most classmates are free:
                </p>
                <div className="space-y-2">
                  {[
                    "Thursday 4:00-6:00 PM",
                    "Friday 2:00-4:00 PM",
                    "Saturday 10:00 AM-12:00 PM",
                    "Sunday 3:00-5:00 PM",
                  ].map((time, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                      <Calendar className="size-4 text-muted-foreground" />
                      <span className="text-sm">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                    />
                    {options.length > 2 && (
                      <Button variant="ghost" size="icon" onClick={() => handleRemoveOption(index)}>
                        <X className="size-4" />
                      </Button>
                    )}
                  </div>
                ))}
                {options.length < 6 && (
                  <Button variant="outline" onClick={handleAddOption} className="w-full bg-transparent">
                    <Plus className="mr-2 size-4" />
                    Add option
                  </Button>
                )}
              </div>
            )}
          </Card>

          {/* Settings */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="multiple" className="text-sm">
                  Allow multiple selections
                </Label>
                <p className="text-xs text-muted-foreground leading-relaxed">Let people choose more than one option</p>
              </div>
              <Switch id="multiple" checked={allowMultiple} onCheckedChange={setAllowMultiple} />
            </div>
          </Card>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild className="flex-1 bg-transparent">
              <Link href="/chat/1">Cancel</Link>
            </Button>
            <Button onClick={handleCreatePoll} className="flex-1">
              Create poll
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
