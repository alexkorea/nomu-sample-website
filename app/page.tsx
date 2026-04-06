import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero"
import { ServicesSection } from "@/components/sections/services"
import { ClientTypeSection } from "@/components/sections/client-type"
import { ProcessSection } from "@/components/sections/process"
import { BenefitsSection } from "@/components/sections/benefits"
import { FaqSection } from "@/components/sections/faq"
import { CtaBanner } from "@/components/sections/cta-banner"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ClientTypeSection />
        <ProcessSection />
        <BenefitsSection />
        <FaqSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
