import { ArrowRight, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ToolsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Cloud background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/clouds-tools.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-white/50 to-background" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
          <Layers className="h-4 w-4" />
          Valuable Features
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl max-w-xl text-balance" style={{ fontFamily: "var(--font-heading)" }}>
          Powerful Tools For Smarter Investment Management
        </h2>
        <p className="mt-4 text-base text-muted-foreground max-w-xl leading-relaxed">
          Take full control of your investment workflow with robust tools designed to simplify analysis, improve visibility, and streamline portfolio operations.
        </p>

        {/* Grid: 2 col features + dashboard image */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left side: 4 feature cards in 2x2 */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Portfolio Tracking & Rebalancing",
                desc: "Easily monitor holdings, track performance, and rebalance your portfolio with just a few clicks -- all in one unified dashboard.",
              },
              {
                title: "Integrated Broker & Exchange Hub",
                desc: "Connect with your preferred brokers and exchanges in one place for seamless order execution, transaction tracking, and asset syncing.",
              },
              {
                title: "Automated Billing & Tax Reporting",
                desc: "Simplify tax season with automatic transaction summaries, gain/loss reports, and export-ready tax documents.",
              },
              {
                title: "Customizable Reports & Dashboards",
                desc: "Build visual dashboards using drag-and-drop widgets to monitor KPIs like ROI, sector exposure, or dividend yield over time.",
              },
            ].map((feature) => (
              <div key={feature.title} className="rounded-2xl border border-border bg-card p-6 flex flex-col">
                <h3 className="text-base font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed flex-1">
                  {feature.desc}
                </p>
                <Button className="mt-5 bg-primary text-primary-foreground rounded-full px-5 h-9 text-xs font-medium w-fit shadow-sm hover:bg-primary/90">
                  View Details <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            ))}
          </div>

          {/* Right side: Dashboard Image Card */}
          <div className="hidden lg:block rounded-2xl border border-border bg-card overflow-hidden shadow-lg">
            <div className="h-full bg-muted/30 p-4 flex flex-col">
              {/* Browser chrome */}
              <div className="rounded-lg border border-border bg-card overflow-hidden flex-1">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-muted/50">
                  <div className="h-2 w-2 rounded-full bg-red-400/60" />
                  <div className="h-2 w-2 rounded-full bg-yellow-400/60" />
                  <div className="h-2 w-2 rounded-full bg-green-400/60" />
                  <div className="ml-2 flex-1 h-5 rounded bg-muted flex items-center px-2">
                    <span className="text-[9px] text-muted-foreground">domain.com/subdomain</span>
                  </div>
                </div>
                {/* Dashboard Content */}
                <div className="p-3">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-[10px] font-semibold text-foreground">Market</span>
                    <span className="text-[9px] text-muted-foreground">Market Online</span>
                  </div>
                  {/* Sidebar + Content */}
                  <div className="flex gap-3">
                    <div className="w-20 flex-shrink-0">
                      {["Dashboard", "My Portfolio", "Market", "Stacking"].map((item, i) => (
                        <div key={item} className={`text-[8px] py-1 px-1.5 rounded ${i === 2 ? "bg-chart-2/10 text-chart-2 font-medium" : "text-muted-foreground"}`}>
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="flex-1">
                      {/* Chart Section */}
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="h-4 w-4 rounded-full bg-orange-400/20 flex items-center justify-center">
                            <span className="text-[7px] text-orange-500 font-bold">B</span>
                          </div>
                          <span className="text-[9px] font-semibold text-foreground">Bitcoin<span className="text-muted-foreground">/BTC</span></span>
                        </div>
                        <div className="text-sm font-bold text-foreground">$94,327.53 <span className="text-[10px] text-green-500">5.67%</span></div>
                      </div>
                      {/* Mini chart */}
                      <div className="h-28 bg-gradient-to-b from-chart-2/5 to-transparent rounded-lg border border-border p-2 relative">
                        <svg viewBox="0 0 200 80" className="w-full h-full" preserveAspectRatio="none">
                          <polyline
                            points="0,60 20,55 40,50 60,45 80,40 100,42 120,35 140,30 160,25 180,20 200,15"
                            fill="none"
                            stroke="oklch(0.62 0.19 260)"
                            strokeWidth="2"
                          />
                          <polyline
                            points="0,60 20,55 40,50 60,45 80,40 100,42 120,35 140,30 160,25 180,20 200,15 200,80 0,80"
                            fill="url(#chartGradient)"
                            opacity="0.2"
                          />
                          <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="oklch(0.62 0.19 260)" />
                              <stop offset="100%" stopColor="oklch(0.62 0.19 260)" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute top-4 right-4 text-[8px] text-muted-foreground bg-card border border-border rounded px-1.5 py-0.5">
                          18 Apr 2024<br />
                          <span className="font-bold text-foreground">$73.01</span>
                        </div>
                      </div>
                      {/* Total Portfolio */}
                      <div className="mt-3 rounded-lg border border-border p-2">
                        <div className="text-[9px] text-muted-foreground">Total Portfolio</div>
                        <div className="text-sm font-bold text-foreground">$9,882.38</div>
                        <div className="text-[8px] text-green-500">You gained $2,456.00 last 6 months</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
