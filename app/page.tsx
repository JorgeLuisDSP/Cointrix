import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PartnersSection, StatsSection } from "@/components/social-proof"
import { AIFeaturesSection } from "@/components/ai-features"
import { ToolsSection } from "@/components/tools-section"
import { InvestmentTypesSection } from "@/components/investment-types"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PartnersSection />
        <StatsSection />
        <AIFeaturesSection />
        <ToolsSection />
        <InvestmentTypesSection />
        <FAQSection />
        <CTASection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}
