import { CheckCircle, Lightbulb, Shield, Star } from "lucide-react"

export function PartnersSection() {
  return (
    <section className="py-12 bg-background">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8 italic">
          Reliable AI-Powered Investment Tools Trusted by Individuals and Institutions Alike
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-20">
          {[
            { name: "DeepQuant", icon: "))" },
            { name: "VisionaryVest", icon: "|||" },
            { name: "INTELLIWEALTH", icon: "//" },
            { name: "ALPHAPF", icon: "*" },
          ].map((partner) => (
            <div key={partner.name} className="flex items-center gap-3 text-muted-foreground/60">
              <span className="text-lg font-mono">{partner.icon}</span>
              <span className="text-xl sm:text-2xl font-bold tracking-wide">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function StatsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Cloud background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/clouds-social.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-white/30 to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Avatars - overlapping circles with real-looking faces */}
        <div className="flex justify-center mb-6">
          <div className="flex -space-x-3">
            {[
              "/images/avatar-1.jpg",
              "/images/avatar-2.jpg",
              "/images/avatar-3.jpg",
            ].map((src, i) => (
              <div
                key={i}
                className="h-12 w-12 rounded-full border-2 border-card overflow-hidden shadow-sm"
              >
                <img
                  src={src}
                  alt={`User avatar ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
            <CheckCircle className="h-4 w-4 text-accent" />
            Trusted by logistics professionals
          </div>
        </div>

        {/* Title with inline colored circle icons */}
        <h2 className="text-3xl font-bold text-center leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl max-w-3xl mx-auto text-balance" style={{ fontFamily: "var(--font-heading)" }}>
          {'Powering Smarter '}
          <span className="inline-flex align-middle">
            <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </span>
          </span>
          {' Investing With AI For '}
          <span className="inline-flex align-middle">
            <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-500 text-card text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14a4 4 0 1 1 4-4 4 4 0 0 1-4 4z"/></svg>
            </span>
          </span>
          {' Traders, Wealth Managers & Finance '}
          <span className="inline-flex align-middle">
            <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-amber-400 text-card text-sm font-bold">
              $
            </span>
          </span>
          {' Teams'}
        </h2>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { icon: Lightbulb, value: "75+", label: "Industry Recognitions" },
            { icon: Shield, value: "12M+", label: "Trades Analyzed" },
            { icon: Star, value: "99%", label: "Satisfaction Rate" },
          ].map((stat, i) => (
            <div key={stat.label} className={`flex flex-col items-center text-center ${i < 2 ? "sm:border-r sm:border-border" : ""}`}>
              <stat.icon className="h-5 w-5 text-muted-foreground mb-3" />
              <div className="text-3xl font-bold text-foreground sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
