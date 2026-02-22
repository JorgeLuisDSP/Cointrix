import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Cloud background image for the banner */}
          <img
            src="/images/clouds-cta.jpeg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Blue tint overlay */}
          <div className="absolute inset-0 bg-primary/85" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
            {/* Left: Laptop image */}
            <div className="relative flex items-end justify-center lg:justify-start p-8 pb-0 lg:pb-0">
              <div className="relative w-full max-w-md -mb-2">
                <img
                  src="/images/laptop-dashboard.jpg"
                  alt="Cointrix dashboard on laptop"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Right: Content */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <h2 className="text-3xl font-bold text-primary-foreground leading-tight sm:text-4xl text-balance" style={{ fontFamily: "var(--font-heading)" }}>
                Maximize Insights Grow Wealth
              </h2>
              <p className="mt-4 text-sm text-primary-foreground/80 leading-relaxed max-w-md">
                Upgrade Your Investment Strategy Today! Track Assets, Forecast Trends, and Make Smarter Moves with Our AI-Powered Dashboard.
              </p>
              <div className="mt-8">
                <Button className="bg-primary text-primary-foreground rounded-full px-6 h-11 text-sm font-medium shadow-lg hover:bg-primary/90">
                  Start Investing Now!
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
