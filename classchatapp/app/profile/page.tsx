"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Users, Settings, LogOut, Shield, Bell, User, ChevronRight, Home, MessageCircle, Calendar } from "lucide-react"
import { signOut, useSession } from "next-auth/react"


export default function ProfilePage() {
  const [settings, setSettings] = useState({
    showRealName: false,
    allowDMs: false,
    showAvailability: true,
    emailNotifications: true,
    pushNotifications: false,
  })

  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false)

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
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
        {/* Profile card */}
        <Card className="p-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-4xl">👤</div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold">SmartScholar42</h2>
              <p className="text-muted-foreground">Computer Science</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">3 classes</Badge>
              <Badge variant="secondary">46 classmates</Badge>
            </div>
            <Button variant="outline" className="bg-transparent">
              <User className="mr-2 size-4" />
              Edit profile
            </Button>
          </div>
        </Card>

        {/* Privacy settings */}
        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-2">
            <Shield className="size-5 text-primary" />
            <h3 className="font-semibold text-lg">Privacy settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <Label htmlFor="showRealName" className="text-base">
                  Show real name
                </Label>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Display your real name alongside your username
                </p>
              </div>
              <Switch
                id="showRealName"
                checked={settings.showRealName}
                onCheckedChange={(checked) => setSettings({ ...settings, showRealName: checked })}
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
                checked={settings.allowDMs}
                onCheckedChange={(checked) => setSettings({ ...settings, allowDMs: checked })}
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
                checked={settings.showAvailability}
                onCheckedChange={(checked) => setSettings({ ...settings, showAvailability: checked })}
              />
            </div>
          </div>
        </Card>

        {/* Notification settings */}
        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-2">
            <Bell className="size-5 text-primary" />
            <h3 className="font-semibold text-lg">Notifications</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <Label htmlFor="emailNotifications" className="text-base">
                  Email notifications
                </Label>
                <p className="text-sm text-muted-foreground leading-relaxed">Receive updates via email</p>
              </div>
              <Switch
                id="emailNotifications"
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
              />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <Label htmlFor="pushNotifications" className="text-base">
                  Push notifications
                </Label>
                <p className="text-sm text-muted-foreground leading-relaxed">Get notified about new messages</p>
              </div>
              <Switch
                id="pushNotifications"
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, pushNotifications: checked })}
              />
            </div>
          </div>
        </Card>

        {/* App settings */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-lg">App settings</h3>

          <div className="space-y-1">
            <Dialog open={showGuidelinesModal} onOpenChange={setShowGuidelinesModal}>
              <DialogTrigger asChild>
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors text-left">
                  <div className="flex items-center gap-3">
                    <Shield className="size-5 text-muted-foreground" />
                    <span>Community guidelines</span>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Community Guidelines</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 pt-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Be Respectful</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Treat all classmates with respect and kindness. We're all here to learn and support each other.
                      Harassment, hate speech, or discrimination of any kind will not be tolerated.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Academic Integrity</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      ClassMates is for collaboration and study support, not cheating. Do not share exam answers,
                      plagiarize work, or violate academic integrity policies. Always follow your instructor's
                      guidelines.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Keep it Relevant</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Keep conversations focused on coursework, studying, and class-related topics. Off-topic spam or
                      promotional content should be kept to a minimum.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Privacy Matters</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Respect others' privacy. Don't share personal information about other students without their
                      consent. Screenshots of private conversations should not be shared publicly.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Report Issues</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      If you see behavior that violates these guidelines, please report it to our moderation team. We
                      take all reports seriously and will take appropriate action.
                    </p>
                  </div>

                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Violations of these guidelines may result in warnings, temporary suspension, or permanent removal
                      from ClassMates. Let's work together to keep our community safe and supportive!
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Link
              href="/help"
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <Settings className="size-5 text-muted-foreground" />
                <span>Help & support</span>
              </div>
              <ChevronRight className="size-4 text-muted-foreground" />
            </Link>
          </div>
        </Card>

        {/* Logout */}
        <Card className="p-4">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-destructive hover:text-destructive"
              onClick={() => signOut({ callbackUrl: "/auth" })}
              >
            <LogOut className="mr-2 size-4" />
            Log out
          </Button>
        </Card>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur-sm md:hidden z-50">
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
            className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-accent transition-colors"
          >
            <MessageCircle className="size-5" />
            <span className="text-xs font-medium">Chat</span>
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center justify-center gap-1 text-primary hover:bg-accent transition-colors"
          >
            <Users className="size-5" />
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
