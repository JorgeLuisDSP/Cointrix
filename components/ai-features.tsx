import { Sparkles, ArrowRight, Settings, BarChart3, TrendingUp } from "lucide-react"

export function AIFeaturesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Cloud background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/clouds-features.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-white/40 to-background" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-chart-2/20 bg-chart-2/5 px-4 py-1.5 text-sm text-chart-2 font-medium">
          <Sparkles className="h-4 w-4" />
          New AI Features
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl max-w-2xl text-balance" style={{ fontFamily: "var(--font-heading)" }}>
          Revolutionize Your Investing With AI
        </h2>
        <p className="mt-4 text-base text-muted-foreground max-w-xl leading-relaxed">
          Leverage machine learning and predictive insights to optimize your portfolio.
        </p>

        {/* 3 Feature Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: AI Suggestion */}
          <div className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
            <div className="rounded-xl border border-border bg-muted/50 p-4 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-5 w-5 rounded bg-green-100 flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-[10px] font-medium text-green-600">AI Suggestion</span>
              </div>
              <p className="text-xs font-semibold text-foreground leading-snug">
                Add 12% green energy stocks to optimize diversification.
              </p>
              <p className="text-[10px] text-muted-foreground mt-1.5 leading-relaxed">
                Balance your portfolio with sustainable growth potential.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <div className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center">
                  <Settings className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center">
                  <BarChart3 className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="ml-auto inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3 py-1 text-[10px] font-medium">
                  View More <ArrowRight className="h-2.5 w-2.5" />
                </div>
              </div>
            </div>
            <h3 className="text-base font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Automated Investment Guidance
            </h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Get real-time, AI-generated suggestions tailored to your risk profile.
            </p>
          </div>

          {/* Card 2: Risk Exposure */}
          <div className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
            <div className="rounded-xl border border-border bg-muted/50 p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-[10px] text-muted-foreground">Extreme Greed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-orange-400" />
                  <span className="text-[10px] text-muted-foreground">Greed</span>
                </div>
              </div>
              {/* Donut Chart */}
              <div className="flex items-center justify-center py-4">
                <div className="relative h-24 w-24">
                  <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="oklch(0.922 0 0)" strokeWidth="4" />
                    <circle
                      cx="18" cy="18" r="14" fill="none"
                      stroke="oklch(0.72 0.17 145)"
                      strokeWidth="4"
                      strokeDasharray="22 88"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="18" cy="18" r="14" fill="none"
                      stroke="oklch(0.65 0.2 40)"
                      strokeWidth="4"
                      strokeDasharray="15 88"
                      strokeDashoffset="-22"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-foreground">25</span>
                    <span className="text-[9px] text-muted-foreground">Extreme Greed</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="text-[10px] text-muted-foreground">Fear</span>
                </div>
              </div>
            </div>
            <h3 className="text-base font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Visualize Your Risk Exposure
            </h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Color-coded asset categories highlight risk concentration.
            </p>
          </div>

          {/* Card 3: High Potential Assets */}
          <div className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
            <div className="rounded-xl border border-border bg-muted/50 p-4 mb-6">
              <div className="flex flex-col gap-2">
                {/* ETH */}
                <div className="flex items-center justify-between rounded-lg bg-card border border-border px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-blue-500/10 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-blue-500">E</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-medium text-foreground">ETH</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-foreground">$3,423.58</div>
                    <div className="text-[10px] text-green-500 flex items-center gap-0.5">
                      <TrendingUp className="h-2.5 w-2.5" /> 3.48%
                    </div>
                  </div>
                </div>
                {/* BTC */}
                  <div className="flex items-center justify-between rounded-lg bg-chart-2/10 border border-chart-2/20 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-orange-400/10 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-orange-500">B</span>
                    </div>
                    <span className="text-[10px] font-medium text-foreground">BTC</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-foreground">$94,327.53</div>
                    <div className="text-[10px] text-green-500 flex items-center gap-0.5">
                      <TrendingUp className="h-2.5 w-2.5" /> 5.87%
                    </div>
                  </div>
                </div>
                {/* SOL */}
                <div className="flex items-center justify-between rounded-lg bg-card border border-border px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-green-500">S</span>
                    </div>
                    <span className="text-[10px] font-medium text-foreground">SOL</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-foreground">$3,423.58</div>
                    <div className="text-[10px] text-green-500 flex items-center gap-0.5">
                      <TrendingUp className="h-2.5 w-2.5" /> 2.12%
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-base font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Discover High-Potential Assets Instantly
            </h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Explore AI-curated recommendations on trending stocks, ETFs, and startups.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
