import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ZodiacGrid } from "@/components/zodiac-grid"
import { Features } from "@/components/features"
import { BirthChart } from "@/components/birth-chart"
import { Testimonials } from "@/components/testimonials"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ZodiacGrid />
        <Features />
        <BirthChart />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
