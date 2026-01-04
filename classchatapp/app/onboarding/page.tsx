"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, ChevronRight, ChevronLeft } from "lucide-react"
import { useEffect } from "react"


const avatarIcons = ["👤", "🎓", "📚", "🧑‍💻", "🧠", "⚡", "🌟", "🎯"]
const majors = [
  "Computer Science",
  "Biology",
  "Economics",
  "Psychology",
  "Engineering",
  "Mathematics",
  "English",
  "Chemistry",
  "Other",
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [checkingProfile, setCheckingProfile] = useState(true)
  const [formData, setFormData] = useState({
    displayName: `Student${Math.floor(Math.random() * 9999)}`,
    avatar: avatarIcons[0],
    major: "",
    showRealName: false,
    allowDMs: false,
    showAvailability: true,
  })

  useEffect(() => {
  const checkProfile = async () => {
    try {
      const res = await fetch("/api/profile", { cache: "no-store" })
      if (!res.ok) {
        setCheckingProfile(false)
        return
      }

      const { profile } = await res.json()

      if (profile) {
        router.replace("/upload-schedule") // replace avoids back button going to onboarding
        return
      }

      setCheckingProfile(false)
    } catch {
      setCheckingProfile(false)
    }
  }

  checkProfile()
}, [router])




 const handleNext = async () => {
  if (step < 3) {
    setStep(step + 1)
    return
  }

  const res = await fetch("/api/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })

  if (!res.ok) {
    const error = await res.json()
    console.error("Failed to save profile:", error)
    return
  }

  router.push("/upload-schedule")
}


  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const generateRandomName = () => {
    const adjectives = ["Smart", "Cool", "Quick", "Bright", "Swift"]
    const nouns = ["Scholar", "Learner", "Student", "Gaucho", "Ninja"]
    const randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)]
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)]
    const randomNum = Math.floor(Math.random() * 999)
    setFormData({ ...formData, displayName: `${randomAdj}${randomNoun}${randomNum}` })
  }

  if (checkingProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-sm text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="size-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">ClassMates</span>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Step {step} of 3</span>
            <span className="text-sm text-muted-foreground">
              {step === 1 ? "Profile" : step === 2 ? "Major" : "Privacy"}
            </span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
        </div>

        {/* Step content */}
        <Card className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Set up your profile</h2>
                <p className="text-muted-foreground">Choose how you want to appear to other students</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <div className="flex gap-2">
                    <Input
                      id="displayName"
                      value={formData.displayName}
                      onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                      placeholder="Your display name"
                    />
                    <Button variant="outline" onClick={generateRandomName} className="whitespace-nowrap bg-transparent">
                      Random
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">This is how other students will see you in chats</p>
                </div>

                <div className="space-y-2">
                  <Label>Choose Avatar</Label>
                  <div className="grid grid-cols-8 gap-2">
                    {avatarIcons.map((icon) => (
                      <button
                        key={icon}
                        onClick={() => setFormData({ ...formData, avatar: icon })}
                        className={`aspect-square rounded-lg border-2 text-2xl flex items-center justify-center transition-all ${
                          formData.avatar === icon
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">What's your major?</h2>
                <p className="text-muted-foreground">
                  This helps us connect you with students in similar fields (optional)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="major">Major</Label>
                <Select value={formData.major} onValueChange={(value) => setFormData({ ...formData, major: value })}>
                  <SelectTrigger id="major">
                    <SelectValue placeholder="Select your major" />
                  </SelectTrigger>
                  <SelectContent>
                    {majors.map((major) => (
                      <SelectItem key={major} value={major}>
                        {major}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">You can skip this and add it later if you prefer</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Privacy settings</h2>
                <p className="text-muted-foreground">Control what information you share with other students</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <Label htmlFor="showRealName" className="text-base">
                      Show real name
                    </Label>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Display your real name alongside your display name in chats
                    </p>
                  </div>
                  <Switch
                    id="showRealName"
                    checked={formData.showRealName}
                    onCheckedChange={(checked) => setFormData({ ...formData, showRealName: checked })}
                  />
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <Label htmlFor="allowDMs" className="text-base">
                      Allow direct messages
                    </Label>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Let other students send you private messages
                    </p>
                  </div>
                  <Switch
                    id="allowDMs"
                    checked={formData.allowDMs}
                    onCheckedChange={(checked) => setFormData({ ...formData, allowDMs: checked })}
                  />
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <Label htmlFor="showAvailability" className="text-base">
                      Show availability
                    </Label>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Let classmates see when you're free based on your schedule
                    </p>
                  </div>
                  <Switch
                    id="showAvailability"
                    checked={formData.showAvailability}
                    onCheckedChange={(checked) => setFormData({ ...formData, showAvailability: checked })}
                  />
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You can change these settings anytime in your profile settings
                </p>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {step > 1 ? (
              <Button variant="ghost" onClick={handleBack}>
                <ChevronLeft className="mr-2 size-4" />
                Back
              </Button>
            ) : (
              <div />
            )}
            <Button onClick={handleNext}>
              {step === 3 ? "Complete" : "Next"}
              <ChevronRight className="ml-2 size-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
