import { Button } from "@/components/ui/button"
import { ArrowRight, Headphones } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Cloud background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/clouds-hero.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-background" />
      </div>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
            <span>The most adaptable WEB 3 investing platform</span>
            <span className="text-base">&#x1F453;</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance" style={{ fontFamily: "var(--font-heading)" }}>
            AI-Powered Investing Made Simple With Cointrix
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base text-muted-foreground leading-relaxed sm:text-lg max-w-2xl mx-auto text-pretty">
            From risk to reward, our AI-powered investment platform gives you complete visibility, adaptive strategies, and predictive control.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button className="bg-primary text-primary-foreground rounded-full px-6 h-11 text-sm font-medium shadow-lg shadow-primary/25 hover:bg-primary/90">
              Start your Trial <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button variant="outline" className="rounded-full px-6 h-11 text-sm font-medium border-border text-foreground bg-card">
              Talk to sales <Headphones className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 mx-auto max-w-5xl">
          <div className="relative rounded-xl border border-border bg-card shadow-2xl shadow-foreground/5 overflow-hidden">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

function DashboardMockup() {
  return (
    <div className="flex h-[420px] sm:h-[500px] bg-card">
      {/* Sidebar */}
      <div className="hidden sm:flex w-48 flex-col border-r border-border bg-card p-4">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-foreground">Cointrix</span>
        </div>
        <div className="text-[10px] text-muted-foreground mb-2 uppercase tracking-wider font-medium">Menu</div>
        {["Dashboard", "My Portfolio", "Market", "Stacking"].map((item, i) => (
          <div
            key={item}
            className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs mb-0.5 ${i === 0 ? "bg-chart-2/10 text-chart-2 font-medium" : "text-muted-foreground"}`}
          >
            <div className={`w-1 h-1 rounded-full ${i === 0 ? "bg-chart-2" : "bg-muted-foreground/30"}`} />
            {item}
          </div>
        ))}
        <div className="text-[10px] text-muted-foreground mb-2 mt-4 uppercase tracking-wider font-medium">Account</div>
        {["Send", "Receive", "Buy & Sell"].map((item) => (
          <div key={item} className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-muted-foreground mb-0.5">
            <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            {item}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 p-4 sm:p-6 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-foreground">Dashboard</span>
            <span className="text-xs text-muted-foreground">Market Online</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-24 rounded bg-muted" />
          </div>
        </div>

        {/* Banner */}
          <div className="rounded-lg bg-gradient-to-r from-chart-2/10 to-chart-2/5 border border-chart-2/20 p-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-chart-2/20 flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-chart-2" />
            </div>
            <div>
              <div className="text-xs font-medium text-foreground">Exciting Update on December 2024!</div>
              <div className="text-[10px] text-muted-foreground">Discover our new features and exclusive tools</div>
            </div>
          </div>
        </div>

        {/* Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* My Balance */}
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-1 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-2" />
              <span className="text-[10px] text-muted-foreground">My Balance</span>
            </div>
            <div className="text-lg font-bold text-foreground">$9,882.38</div>
            <div className="text-[10px] text-muted-foreground mt-1">BTC</div>
            {/* Mini chart */}
            <div className="mt-2 h-10 flex items-end gap-0.5">
              {[40, 55, 35, 60, 45, 70, 50, 65, 75, 55, 80, 60].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-chart-2/30" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          {/* My Portfolio */}
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-1 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="text-[10px] text-muted-foreground">My Portfolio</span>
            </div>
            <div className="text-xs text-muted-foreground mb-2">3 Total Assets</div>
            <div className="flex flex-col gap-1.5">
              {[
                { name: "BTC", value: "$6,173.181", pct: "5.87%", color: "bg-orange-400" },
                { name: "ADA", value: "$2,541.210", pct: "5.87%", color: "bg-blue-500" },
                { name: "DOT", value: "$1,156.127", pct: "5.87%", color: "bg-pink-500" },
              ].map((asset) => (
                <div key={asset.name} className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-4 h-4 rounded-full ${asset.color} flex items-center justify-center text-[8px] text-card font-bold`}>
                      {asset.name[0]}
                    </div>
                    <span className="font-medium text-foreground">{asset.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-foreground">{asset.value}</span>
                    <span className="text-green-500">{asset.pct}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Mover */}
          <div className="hidden sm:block rounded-lg border border-border p-3">
            <div className="flex items-center gap-1 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-[10px] text-muted-foreground">Top Mover</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {[
                { name: "BTC", value: "$94,327.53" },
                { name: "SOL", value: "$3,423.58" },
                { name: "ENE", value: "$6..." },
              ].map((coin) => (
                <div key={coin.name} className="flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">{coin.name}</span>
                  <span className="text-foreground font-medium">{coin.value}</span>
                </div>
              ))}
            </div>
            {/* Fear & Greed mini */}
            <div className="mt-3 flex items-center justify-center">
              <div className="relative h-16 w-16">
                <svg viewBox="0 0 36 36" className="h-full w-full">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="oklch(0.922 0 0)"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="oklch(0.62 0.19 260)"
                    strokeWidth="3"
                    strokeDasharray="43, 100"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-bold text-foreground">43</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
