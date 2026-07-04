"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Tesseract from "tesseract.js"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Upload, ImageIcon, X, Plus, Pencil, AlertCircle, LogOut } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { UCSB_SUBJECTS } from "@/lib/ucsbSubjects"
import { signOut } from "next-auth/react"




interface ClassInfo {
  code: string
  section: string
  days: string
  time: string
}

/**
 * Extract UCSB-ish course codes from OCR text.
 * Examples: CMPSC 130A, PSTAT 120A, MATH 4B, ECON 10A, ECE 152A
 */
function extractCourseCodes(text: string): string[] {
  const upper = text.toUpperCase()

  // SUBJECT + NUMBER (e.g., CMPSC 130A, PSTAT 120A, MATH 4B)
  const re = /\b([A-Z]{2,6})\s*[-]?\s*(\d{1,3}[A-Z]{0,2})\b/g

  const seen = new Set<string>()
  const results: string[] = []
  let m: RegExpExecArray | null

  while ((m = re.exec(upper)) !== null) {
    const subject = m[1]
    const number = m[2]

    // ✅ Only allow real UCSB subjects
    if (!UCSB_SUBJECTS.has(subject)) continue

    const code = `${subject} ${number}`
    if (!seen.has(code)) {
      seen.add(code)
      results.push(code)
    }
  }

  return results
}


export default function UploadSchedulePage() {
  const router = useRouter()

  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [extractedClasses, setExtractedClasses] = useState<ClassInfo[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const [showManualEntry, setShowManualEntry] = useState(false)
  const [newClass, setNewClass] = useState<ClassInfo>({ code: "", section: "", days: "", time: "" })

  const [isParsing, setIsParsing] = useState(false)
  const [parseError, setParseError] = useState("")

  const runLocalOCR = async (file: File) => {
    setIsParsing(true)
    setParseError("")
    setExtractedClasses([])

    try {
      // OCR in browser (no backend)
      const { data } = await Tesseract.recognize(file, "eng", {
        logger: () => {
          // You can log progress if you want:
          // console.log(m)
        },
      })

      const text = data?.text ?? ""

      const codes = extractCourseCodes(text)

      const parsed: ClassInfo[] = codes.map((code) => ({
        code,
        section: "",
        days: "",
        time: "",
      }))

      setExtractedClasses(parsed)

      if (!parsed.length) {
        setParseError("No classes detected. Try a clearer screenshot, or enter classes manually.")
      }
    } catch (err: any) {
      setParseError(err?.message ?? "OCR failed. Try a clearer screenshot or enter classes manually.")
    } finally {
      setIsParsing(false)
    }
  }

  const handleFileUpload = async (file: File) => {
    if (!file || !file.type.startsWith("image/")) {
      setParseError("Please upload an image file (PNG/JPG).")
      return
    }

    // Preview first
    const reader = new FileReader()
    reader.onload = async (e) => {
      setUploadedImage(e.target?.result as string)
      await runLocalOCR(file)
    }
    reader.readAsDataURL(file)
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
    const file = e.dataTransfer.files?.[0]
    if (file) void handleFileUpload(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) void handleFileUpload(file)
  }

  const handleRemoveClass = (index: number) => {
    setExtractedClasses((prev) => prev.filter((_, i) => i !== index))
  }

  const handleAddManualClass = () => {
    if (!newClass.code.trim()) return

    setExtractedClasses((prev) => [...prev, { ...newClass, code: newClass.code.trim() }])
    setNewClass({ code: "", section: "", days: "", time: "" })
    setShowManualEntry(false)
    setParseError("")
  }

  const [isSaving, setIsSaving] = useState(false)

  const handleContinue = async () => {
    setIsSaving(true)
    try {
      await fetch("/api/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classes: extractedClasses.map((c) => ({
            courseCode: c.code,
            section: c.section || undefined,
            days: c.days || undefined,
            time: c.time || undefined,
          })),
        }),
      })
    } finally {
      setIsSaving(false)
      router.push("/classes")
    }
  }

  const resetUpload = () => {
    setUploadedImage(null)
    setExtractedClasses([])
    setIsParsing(false)
    setParseError("")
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
          <Button
            variant="ghost"
            onClick={() => signOut({ callbackUrl: "/auth" })}
            className="gap-2"
          >
            <LogOut className="size-4" />
            Log out
          </Button>
        </div>

        <div className="space-y-6">
          {/* Instructions */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Upload your schedule</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Upload a screenshot of your schedule (GOLD works great) or enter classes manually. We’ll extract your
              course codes so you can join class group chats.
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
                      Upload a screenshot of your schedule from GOLD or any other format.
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

                  <p className="text-xs text-muted-foreground">Supports PNG / JPG screenshots</p>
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
                      <li>• Include course codes (e.g., CMPSC 130A)</li>
                      <li>• Screenshots from GOLD work great</li>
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
                  <Button variant="ghost" size="sm" onClick={resetUpload}>
                    Upload different screenshot
                  </Button>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-border bg-muted/30">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Schedule preview"
                    className="w-full max-h-96 object-contain"
                  />
                </div>

                {parseError && (
                  <Alert variant="destructive">
                    <AlertCircle className="size-4" />
                    <AlertDescription>{parseError}</AlertDescription>
                  </Alert>
                )}
              </Card>

              {/* Extracted classes */}
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">Extracted classes</h3>
                    <p className="text-sm text-muted-foreground">
                      {isParsing
                        ? "Analyzing your schedule locally..."
                        : extractedClasses.length === 0
                          ? "No classes detected yet."
                          : "Review and edit your classes below"}
                    </p>
                  </div>

                  <Dialog open={showManualEntry} onOpenChange={setShowManualEntry}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" disabled={isParsing}>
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
                          <Label htmlFor="code2">Course Code</Label>
                          <Input
                            id="code2"
                            placeholder="e.g., CMPSC 130A"
                            value={newClass.code}
                            onChange={(e) => setNewClass({ ...newClass, code: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="section2">Section</Label>
                          <Input
                            id="section2"
                            placeholder="e.g., Lec 1"
                            value={newClass.section}
                            onChange={(e) => setNewClass({ ...newClass, section: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="days2">Days</Label>
                            <Input
                              id="days2"
                              placeholder="e.g., MWF"
                              value={newClass.days}
                              onChange={(e) => setNewClass({ ...newClass, days: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="time2">Time</Label>
                            <Input
                              id="time2"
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

                {isParsing ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : extractedClasses.length === 0 ? (
                  <div className="py-6 text-sm text-muted-foreground">
                    {parseError || "Try a clearer screenshot, or add classes manually."}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {extractedClasses.map((classInfo, index) => (
                      <div
                        key={`${classInfo.code}-${index}`}
                        className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:shadow-sm transition-shadow"
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <Badge variant="outline" className="font-mono font-semibold">
                            {classInfo.code}
                          </Badge>

                          {classInfo.section ? (
                            <span className="text-sm text-muted-foreground">{classInfo.section}</span>
                          ) : null}

                          {classInfo.days ? (
                            <>
                              <span className="text-sm text-muted-foreground">•</span>
                              <span className="text-sm">{classInfo.days}</span>
                            </>
                          ) : null}

                          {classInfo.time ? (
                            <span className="text-sm text-muted-foreground">{classInfo.time}</span>
                          ) : null}
                        </div>

                        <Button variant="ghost" size="icon" onClick={() => handleRemoveClass(index)}>
                          <X className="size-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}


              </Card>

              {extractedClasses.length > 0 && !isParsing && (
                <div className="flex justify-end pt-4">
                  <Button size="lg" onClick={handleContinue} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Continue to classes"}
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
