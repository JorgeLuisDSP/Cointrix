import { Button } from "@/components/ui/button"
import { LayoutGrid, Settings2 } from "lucide-react"

export function InvestmentTypesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Cloud bg */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/clouds-invest.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-white/30 to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating icons grid */}
        <div className="relative h-52 sm:h-60 mb-8 max-w-2xl mx-auto">
          {/* Row 1 - spread across */}
          <div className="absolute top-0 left-[12%]">
            <FloatingIcon bg="bg-red-500" ring="ring-red-100" letter="A" textColor="text-card" size="md" />
          </div>
          <div className="absolute top-0 left-[42%]">
            <FloatingIcon bg="bg-orange-500" ring="ring-orange-100" letter="G" textColor="text-card" size="sm" />
          </div>
          <div className="absolute top-2 right-[10%]">
            <FloatingIcon bg="bg-slate-100" ring="ring-slate-50" letter="intel" textColor="text-foreground" size="lg" />
          </div>

          {/* Row 2 */}
          <div className="absolute top-20 left-[22%]">
            <FloatingIcon bg="bg-red-500" ring="ring-red-100" letter="M" textColor="text-card" size="md" />
          </div>
          <div className="absolute top-16 left-[38%]">
            <FloatingIcon bg="bg-amber-400" ring="ring-amber-100" letter="B" textColor="text-card" size="lg" />
          </div>
          <div className="absolute top-16 right-[28%]">
            <FloatingIcon bg="bg-red-400" ring="ring-red-100" letter="JJ" textColor="text-card" size="lg" />
          </div>
          <div className="absolute top-20 right-[16%]">
            <FloatingIcon bg="bg-green-500" ring="ring-green-100" letter="S" textColor="text-card" size="md" />
          </div>
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
            <Settings2 className="h-4 w-4" />
            Type of Investment
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl max-w-lg mx-auto text-balance" style={{ fontFamily: "var(--font-heading)" }}>
          Invest Smarter, Across Every Asset Type
        </h2>
        <p className="mt-4 text-center text-base text-muted-foreground max-w-lg mx-auto leading-relaxed text-pretty italic">
          {'From crypto to stocks and beyond\u2014track, manage, and grow your portfolio with unified intelligence.'}
        </p>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Button className="bg-primary text-primary-foreground rounded-full px-6 h-11 text-sm font-medium shadow-lg shadow-primary/25 hover:bg-primary/90">
            View more markets <LayoutGrid className="h-4 w-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function FloatingIcon({
  bg,
  ring,
  textColor,
  letter,
  size,
}: {
  bg: string
  ring: string
  textColor: string
  letter: string
  size: "sm" | "md" | "lg"
}) {
  const sizeClasses = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-14 w-14",
  }
  const ringSizeClasses = {
    sm: "h-14 w-14",
    md: "h-16 w-16",
    lg: "h-20 w-20",
  }
  return (
    <div className={`${ringSizeClasses[size]} rounded-full ${ring} ring-4 flex items-center justify-center`}>
      <div className={`${sizeClasses[size]} rounded-full ${bg} shadow-md flex items-center justify-center`}>
        <span className={`${textColor} font-bold ${size === "lg" ? "text-xs" : "text-[10px]"}`}>{letter}</span>
      </div>
    </div>
  )
}
