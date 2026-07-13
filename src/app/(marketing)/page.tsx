import { LandingNavbar } from "@/components/landing/landing-navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { LogoBar } from "@/components/landing/logo-bar"
import { FeaturesGrid } from "@/components/landing/features-grid"
import { BentoShowcase } from "@/components/landing/bento-showcase"
import { HowItWorks } from "@/components/landing/how-it-works"
import { MetricsSection } from "@/components/landing/metrics-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { PricingSection } from "@/components/landing/pricing-section"
import { FaqSection } from "@/components/landing/faq-section"
import { FinalCta } from "@/components/landing/final-cta"

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingNavbar />
      <main>
        <HeroSection />
        <LogoBar />
        <FeaturesGrid />
        <BentoShowcase />
        <HowItWorks />
        <MetricsSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <FinalCta />
      </main>
    </div>
  )
}
