"use client"

import { HelpCircle, TrendingUp } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    question: "What Are The Upfront Costs?",
    answer:
      "Pricing depends on your subscription tier and selected features. We offer flexible plans for individuals and institutions, with optional onboarding and data migration services.",
  },
  {
    question: "Does This Dashboard Support Crypto & Stocks?",
    answer:
      "Yes, Cointrix supports a wide range of asset types including cryptocurrencies, stocks, ETFs, bonds, and more. Our unified dashboard gives you a single view of your entire portfolio across all asset classes.",
  },
  {
    question: "How Accurate Are The AI Predictions?",
    answer:
      "Our AI models are trained on vast amounts of historical and real-time market data, achieving high accuracy rates. We continuously refine our algorithms and provide confidence scores with every prediction to help you make informed decisions.",
  },
  {
    question: "Is My Financial Data Secure?",
    answer:
      "Absolutely. We use bank-level encryption (AES-256), multi-factor authentication, and comply with SOC 2 Type II standards. Your data is never shared with third parties and is stored in secure, geographically distributed data centers.",
  },
  {
    question: "Can I Sync With My Existing Broker Accounts?",
    answer:
      "Yes, Cointrix integrates with major brokers and exchanges including Coinbase, Binance, Robinhood, TD Ameritrade, and many more. Our API connections provide real-time syncing of your positions and transactions.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Decorative Image with floating cards */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden h-[500px]">
              {/* Businessman photo */}
              <img
                src="/images/happy-businessman.jpg"
                alt="Happy investor celebrating success"
                className="absolute inset-0 w-full h-full object-cover object-top rounded-2xl"
              />

              {/* Chart line overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 500" preserveAspectRatio="none">
                <polyline
                  points="0,350 40,340 80,330 120,280 160,260 200,250 240,200 280,180 320,160 360,140 400,100"
                  fill="none"
                  stroke="oklch(0.62 0.19 260)"
                  strokeWidth="2.5"
                  strokeDasharray="6 3"
                  opacity="0.6"
                />
              </svg>

              {/* BTC Card - top left */}
              <div className="absolute top-6 left-4 rounded-xl bg-card/95 backdrop-blur-sm border border-border shadow-lg px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-orange-400 flex items-center justify-center">
                    <span className="text-xs font-bold text-card">B</span>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">BTC</div>
                    <div className="text-sm font-bold text-foreground">$6,173.181</div>
                  </div>
                  <div className="flex items-center gap-0.5 ml-2 text-green-500 text-xs font-medium">
                    <TrendingUp className="h-3 w-3" /> 5.87%
                  </div>
                </div>
              </div>

              {/* Date + Price tooltip - middle right */}
              <div className="absolute top-[45%] right-6 bg-card/95 backdrop-blur-sm border border-border rounded-lg px-3 py-2 shadow-lg">
                <div className="text-[11px] text-muted-foreground">18 Apr 2024</div>
                <div className="text-base font-bold text-foreground">$73.01</div>
              </div>

              {/* DOT Card - bottom center */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-card/95 backdrop-blur-sm border border-border shadow-lg px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-full bg-pink-500 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-card">D</span>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">DOT</div>
                    <div className="text-sm font-bold text-foreground">$1,156.127</div>
                  </div>
                  <div className="flex items-center gap-0.5 ml-2 text-green-500 text-xs font-medium">
                    <TrendingUp className="h-3 w-3" /> 5.87%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: FAQ */}
          <div>
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
              <HelpCircle className="h-4 w-4" />
              FAQ
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl text-balance" style={{ fontFamily: "var(--font-heading)" }}>
              Frequently Asked Questions
            </h2>

            <div className="mt-8">
              <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b border-border">
                    <AccordionTrigger className="text-sm font-medium text-foreground py-5 hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
