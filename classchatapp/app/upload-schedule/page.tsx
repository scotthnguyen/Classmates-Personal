"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Upload, ImageIcon, X, Plus, Pencil } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ClassInfo {
  code: string
  section: string
  days: string
  time: string
}

const mockExtractedClasses: ClassInfo[] = [
  { code: "CMPSC 130A", section: "Lec 1", days: "MWF", time: "10:00-10:50 AM" },
  { code: "MATH 4B", section: "Lec 2", days: "TR", time: "2:00-3:15 PM" },
  { code: "ECON 10A", section: "Lec 3", days: "MWF", time: "1:00-1:50 PM" },
]

export default function UploadSchedulePage() {
  const router = useRouter()
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [extractedClasses, setExtractedClasses] = useState<ClassInfo[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [showManualEntry, setShowManualEntry] = useState(false)
  const [newClass, setNewClass] = useState<ClassInfo>({ code: "", section: "", days: "", time: "" })

  const handleFileUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        // Simulate class extraction
        setTimeout(() => {
          setExtractedClasses(mockExtractedClasses)
        }, 1500)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    handleFileUpload(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileUpload(file)
  }

  const handleRemoveClass = (index: number) => {
    setExtractedClasses(extractedClasses.filter((_, i) => i !== index))
  }

  const handleAddManualClass = () => {
    if (newClass.code && newClass.section) {
      setExtractedClasses([...extractedClasses, newClass])
      setNewClass({ code: "", section: "", days: "", time: "" })
      setShowManualEntry(false)
    }
  }

  const handleContinue = () => {
    router.push("/classes")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="size-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">ClassMates</span>
          </div>
        </div>

        <div className="space-y-6">
          {/* Instructions */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Upload your schedule</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Take a screenshot of your class schedule or enter your classes manually. We'll help you find classmates in
              each course.
            </p>
          </div>

          {!uploadedImage ? (
            <>
              {/* Upload card */}
              <Card
                className={`p-12 border-2 border-dashed transition-all ${
                  isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Upload className="size-8 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">Drag and drop your schedule</h3>
                    <p className="text-muted-foreground max-w-md leading-relaxed">
                      Upload a screenshot of your schedule from GOLD or any other format
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Button asChild>
                      <label className="cursor-pointer">
                        <ImageIcon className="mr-2 size-4" />
                        Choose file
                        <input type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
                      </label>
                    </Button>
                    <span className="text-sm text-muted-foreground">or</span>
                    <Dialog open={showManualEntry} onOpenChange={setShowManualEntry}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="bg-transparent">
                          <Pencil className="mr-2 size-4" />
                          Enter manually
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add class manually</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label htmlFor="code">Course Code</Label>
                            <Input
                              id="code"
                              placeholder="e.g., CMPSC 130A"
                              value={newClass.code}
                              onChange={(e) => setNewClass({ ...newClass, code: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="section">Section</Label>
                            <Input
                              id="section"
                              placeholder="e.g., Lec 1"
                              value={newClass.section}
                              onChange={(e) => setNewClass({ ...newClass, section: e.target.value })}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="days">Days</Label>
                              <Input
                                id="days"
                                placeholder="e.g., MWF"
                                value={newClass.days}
                                onChange={(e) => setNewClass({ ...newClass, days: e.target.value })}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="time">Time</Label>
                              <Input
                                id="time"
                                placeholder="e.g., 10:00 AM"
                                value={newClass.time}
                                onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                              />
                            </div>
                          </div>
                          <Button onClick={handleAddManualClass} className="w-full">
                            Add class
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <p className="text-xs text-muted-foreground">Supports PNG, JPG, or PDF files</p>
                </div>
              </Card>

              {/* Info card */}
              <Card className="p-6 bg-muted/30">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <ImageIcon className="size-5 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold">Tips for best results</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                      <li>• Make sure the schedule is clearly visible</li>
                      <li>• Include course codes, sections, and meeting times</li>
                      <li>• Screenshots from GOLD work great!</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </>
          ) : (
            <>
              {/* Preview section */}
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">Schedule preview</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setUploadedImage(null)
                      setExtractedClasses([])
                    }}
                  >
                    Upload different image
                  </Button>
                </div>
                <div className="relative rounded-lg overflow-hidden border border-border bg-muted/30">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Schedule preview"
                    className="w-full max-h-96 object-contain"
                  />
                </div>
              </Card>

              {/* Extracted classes */}
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">Extracted classes</h3>
                    <p className="text-sm text-muted-foreground">
                      {extractedClasses.length === 0
                        ? "Analyzing your schedule..."
                        : "Review and edit your classes below"}
                    </p>
                  </div>
                  <Dialog open={showManualEntry} onOpenChange={setShowManualEntry}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" disabled={extractedClasses.length === 0}>
                        <Plus className="mr-2 size-4" />
                        Add class
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add class manually</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label htmlFor="code">Course Code</Label>
                          <Input
                            id="code"
                            placeholder="e.g., CMPSC 130A"
                            value={newClass.code}
                            onChange={(e) => setNewClass({ ...newClass, code: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="section">Section</Label>
                          <Input
                            id="section"
                            placeholder="e.g., Lec 1"
                            value={newClass.section}
                            onChange={(e) => setNewClass({ ...newClass, section: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="days">Days</Label>
                            <Input
                              id="days"
                              placeholder="e.g., MWF"
                              value={newClass.days}
                              onChange={(e) => setNewClass({ ...newClass, days: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="time">Time</Label>
                            <Input
                              id="time"
                              placeholder="e.g., 10:00 AM"
                              value={newClass.time}
                              onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                            />
                          </div>
                        </div>
                        <Button onClick={handleAddManualClass} className="w-full">
                          Add class
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {extractedClasses.length === 0 ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-3">
                    {extractedClasses.map((classInfo, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:shadow-sm transition-shadow"
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <Badge variant="outline" className="font-mono font-semibold">
                            {classInfo.code}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{classInfo.section}</span>
                          <span className="text-sm text-muted-foreground">•</span>
                          <span className="text-sm">{classInfo.days}</span>
                          <span className="text-sm text-muted-foreground">{classInfo.time}</span>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveClass(index)}>
                          <X className="size-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {extractedClasses.length > 0 && (
                <div className="flex justify-end pt-4">
                  <Button size="lg" onClick={handleContinue}>
                    Continue to classes
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
