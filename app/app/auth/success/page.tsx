"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Sparkles } from "lucide-react"

type Sparkle = {
  left: string
  top: string
  animationDelay: string
  animationDuration: string
}

export default function SuccessPage() {
  const router = useRouter()
  const { status } = useSession()
  const [dots, setDots] = useState(0)

  // Only render sparkles after the component mounts (client-side)
  const [sparkles, setSparkles] = useState<Sparkle[] | null>(null)

  useEffect(() => {
    // guard: don't let people type /auth/success manually
    if (status === "unauthenticated") {
      router.replace("/auth")
      return
    }
    if (status !== "authenticated") return

    const dotInterval = setInterval(() => {
      setDots((prev) => (prev + 1) % 4)
    }, 300)

    const redirectTimeout = setTimeout(() => {
      router.push("/onboarding")
    }, 2500)

    return () => {
      clearInterval(dotInterval)
      clearTimeout(redirectTimeout)
    }
  }, [router, status])

  useEffect(() => {
    // generate deterministic-ish sparkles on the client after mount
    const s: Sparkle[] = Array.from({ length: 8 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random()}s`,
      animationDuration: "2s",
    }))
    setSparkles(s)
  }, [])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="p-12 max-w-md w-full space-y-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {sparkles?.map((s, i) => (
            <Sparkles
              key={i}
              className="absolute size-4 text-primary/30 animate-ping"
              style={{
                left: s.left,
                top: s.top,
                animationDelay: s.animationDelay,
                animationDuration: s.animationDuration,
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
            <h1 className="text-2xl font-bold">
              {status === "authenticated" ? "Verification Successful!" : "Checking session..."}
            </h1>
            <p className="text-muted-foreground">
              {status === "authenticated" ? `Setting up your account${".".repeat(dots)}` : "Please wait..."}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
