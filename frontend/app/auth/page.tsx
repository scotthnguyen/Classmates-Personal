"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Chrome, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function AuthPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    setError("")

    // Simulate Google sign in
    setTimeout(() => {
      // Check if email is @ucsb.edu (mock validation)
      const mockEmail = "student@ucsb.edu" // In real app, this comes from Google OAuth

      if (mockEmail.endsWith("@ucsb.edu")) {
        router.push("/auth/success")
      } else {
        setError("Only @ucsb.edu email addresses are allowed at this time.")
        setIsLoading(false)
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="size-16 rounded-2xl bg-primary flex items-center justify-center">
              <Users className="size-9 text-primary-foreground" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Welcome to ClassMates</h1>
            <p className="text-muted-foreground text-balance">Sign in with your UCSB email to get started</p>
          </div>
        </div>

        {/* Auth card */}
        <Card className="p-8 space-y-6">
          <div className="space-y-4">
            <Button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              size="lg"
              variant="outline"
              className="w-full text-base bg-transparent"
            >
              <Chrome className="mr-2 size-5" />
              {isLoading ? "Signing in..." : "Sign in with Google"}
            </Button>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>

          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-start gap-3 text-sm">
              <AlertCircle className="size-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">Only @ucsb.edu emails allowed</span>
                <br />
                You must use your official UCSB Google account to access ClassMates.
              </p>
            </div>
          </div>
        </Card>

        {/* Footer links */}
        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            By signing in, you agree to our{" "}
            <Link href="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </p>
          <Button asChild variant="ghost" size="sm">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
