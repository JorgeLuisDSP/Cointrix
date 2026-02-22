"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"

export function NewsletterSection() {
  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                Get the update about Cointrix!
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Subscribe to our newsletter and never miss an opportunity to grow.
              </p>
            </div>
            <div className="flex-1 max-w-md">
              <div className="flex gap-3">
                <Input
                  type="email"
                  placeholder="What's your email?"
                  className="h-11 rounded-lg border-border bg-muted/50 text-sm"
                />
                <Button className="bg-primary text-primary-foreground rounded-lg px-6 h-11 text-sm font-medium whitespace-nowrap">
                  Subscribe
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Checkbox id="terms" className="h-4 w-4" />
                <label htmlFor="terms" className="text-xs text-muted-foreground cursor-pointer">
                  I agree to the{" "}
                  <Link href="#" className="text-foreground underline underline-offset-2">
                    Terms & privacy policy
                  </Link>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
