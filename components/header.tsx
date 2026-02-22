"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-lg font-bold text-foreground tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>Cointrix</span>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            <Link href="#" className="flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              AI Solutions
            </Link>
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Portfolio
            </Link>
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="sm" className="text-foreground font-medium">
              Sign In
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground rounded-full px-5 font-medium">
              Start your Trial
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="flex flex-col gap-1 px-4 py-4">
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground">Features</Link>
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground">AI Solutions</Link>
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground">Portfolio</Link>
            <Link href="#" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground">Resources</Link>
            <div className="flex flex-col gap-2 pt-3 border-t border-border mt-2">
              <Button variant="ghost" size="sm" className="justify-start">Sign In</Button>
              <Button size="sm" className="bg-primary text-primary-foreground rounded-full">Start your Trial</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
