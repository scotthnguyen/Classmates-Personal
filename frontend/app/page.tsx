import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, Users, MessageCircle, ChevronRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="size-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">ClassMates</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How it works
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
          </nav>
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link href="/auth">Sign in</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance leading-tight">
            Find your classmates.
            <br />
            <span className="text-primary">Study together.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Connect with students in your classes, join group chats, and never miss important study sessions or
            assignments again.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="text-base px-8">
              <Link href="/auth">
                Get started
                <ChevronRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base px-8 bg-transparent">
              <Link href="#how-it-works">How it works</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Why students love ClassMates</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
              Built for students, by students. Simple, secure, and designed to help you succeed.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-8 space-y-4 hover:shadow-lg transition-shadow">
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">UCSB Verified</h3>
              <p className="text-muted-foreground leading-relaxed">
                Only verified @ucsb.edu email addresses can join. Your privacy and safety come first.
              </p>
            </Card>
            <Card className="p-8 space-y-4 hover:shadow-lg transition-shadow">
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Pseudo Anonymous</h3>
              <p className="text-muted-foreground leading-relaxed">
                Choose your display name and avatar. Share your real name only when you want to.
              </p>
            </Card>
            <Card className="p-8 space-y-4 hover:shadow-lg transition-shadow">
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageCircle className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Group Chats</h3>
              <p className="text-muted-foreground leading-relaxed">
                Join or create group chats for every class. Collaborate, share notes, and stay connected.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Get started in minutes</h2>
              <p className="text-muted-foreground text-lg text-balance">
                Three simple steps to connect with your classmates
              </p>
            </div>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                  1
                </div>
                <div className="space-y-2 pt-1">
                  <h3 className="text-xl font-semibold">Sign in with your UCSB email</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Verify your identity using your @ucsb.edu Google account. Quick and secure.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                  2
                </div>
                <div className="space-y-2 pt-1">
                  <h3 className="text-xl font-semibold">Upload your class schedule</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Take a screenshot of your schedule or enter classes manually. We'll match you with classmates.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                  3
                </div>
                <div className="space-y-2 pt-1">
                  <h3 className="text-xl font-semibold">Join group chats and connect</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Start chatting with classmates, schedule study sessions, and ace your classes together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">What students are saying</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4">
              <div className="flex gap-1 text-primary">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="size-4 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "ClassMates made it so easy to find study partners in my CS classes. I don't know what I'd do without
                it!"
              </p>
              <div className="pt-2">
                <p className="font-semibold">Sarah M.</p>
                <p className="text-sm text-muted-foreground">Computer Science, 3rd Year</p>
              </div>
            </Card>
            <Card className="p-6 space-y-4">
              <div className="flex gap-1 text-primary">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="size-4 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "Finally, a way to connect with classmates that respects my privacy. The pseudo-anonymous feature is
                perfect."
              </p>
              <div className="pt-2">
                <p className="font-semibold">Alex K.</p>
                <p className="text-sm text-muted-foreground">Biology, 2nd Year</p>
              </div>
            </Card>
            <Card className="p-6 space-y-4">
              <div className="flex gap-1 text-primary">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="size-4 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "The group chat feature is a game changer. We use it to coordinate projects and share resources."
              </p>
              <div className="pt-2">
                <p className="font-semibold">Jordan T.</p>
                <p className="text-sm text-muted-foreground">Economics, 4th Year</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Frequently asked questions</h2>
            </div>
            <div className="space-y-6">
              <Card className="p-6 space-y-3">
                <h3 className="font-semibold text-lg">Is ClassMates free to use?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes! ClassMates is completely free for all UCSB students. We're funded by the university to support
                  student success.
                </p>
              </Card>
              <Card className="p-6 space-y-3">
                <h3 className="font-semibold text-lg">How is my privacy protected?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You control what information you share. By default, only your chosen display name and avatar are
                  visible. You can toggle whether to show your real name or allow direct messages.
                </p>
              </Card>
              <Card className="p-6 space-y-3">
                <h3 className="font-semibold text-lg">Can I join if I'm not at UCSB?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Currently, ClassMates is only available to UCSB students with verified @ucsb.edu email addresses.
                  We're planning to expand to other universities soon!
                </p>
              </Card>
              <Card className="p-6 space-y-3">
                <h3 className="font-semibold text-lg">What if I have a problem or question?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're here to help! You can reach our support team through the app's settings page, or email us at
                  support@classmates.app.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">Ready to connect with your classmates?</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Join hundreds of UCSB students already using ClassMates
          </p>
          <Button asChild size="lg" className="text-base px-8">
            <Link href="/auth">
              Get started now
              <ChevronRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
                  <Users className="size-5 text-primary-foreground" />
                </div>
                <span className="font-semibold">ClassMates</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Connecting UCSB students, one class at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="hover:text-foreground transition-colors">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="#faq" className="hover:text-foreground transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/guidelines" className="hover:text-foreground transition-colors">
                    Community Guidelines
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 ClassMates. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
