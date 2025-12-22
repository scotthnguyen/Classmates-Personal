"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Sparkles } from "lucide-react"

export default function SuccessPage() {
  const router = useRouter()
  const [dots, setDots] = useState(0)

  useEffect(() => {
    // Animate dots
    const dotInterval = setInterval(() => {
      setDots((prev) => (prev + 1) % 4)
    }, 300)

    // Redirect to onboarding after animation
    const redirectTimeout = setTimeout(() => {
      router.push("/onboarding")
    }, 2500)

    return () => {
      clearInterval(dotInterval)
      clearTimeout(redirectTimeout)
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="p-12 max-w-md w-full space-y-8 text-center relative overflow-hidden">
        {/* Subtle confetti-style animation with sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <Sparkles
              key={i}
              className="absolute size-4 text-primary/30 animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 1}s`,
                animationDuration: "2s",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex justify-center">
            <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center animate-scale-in">
              <CheckCircle2 className="size-12 text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Verification Successful!</h1>
            <p className="text-muted-foreground">Setting up your account{".".repeat(dots)}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
