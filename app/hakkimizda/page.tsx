import { AboutNavbar } from "@/components/about-navbar"
import { AboutHero } from "@/components/about/about-hero"
import { SymbolSection } from "@/components/about/symbol-section"
import { PrinciplesSection } from "@/components/about/principles-section"
import { StructureSection } from "@/components/about/structure-section"
import { DisclaimerSection } from "@/components/about/disclaimer-section"
import { Footer } from "@/components/footer"

export default function HakkimizdaPage() {
  return (
    <main className="min-h-screen bg-background">
      <AboutNavbar />
      <AboutHero />
      <SymbolSection />
      <PrinciplesSection />
      <StructureSection />
      <DisclaimerSection />
      <Footer />
    </main>
  )
}
