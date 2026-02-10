"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Menu, Flame, Building2, Newspaper, Home } from "lucide-react"
import { useNavigation, ViewType } from "@/lib/navigation-context"

const corporateLinks: { view: ViewType; label: string; description: string }[] = [
  { view: "hakkimizda", label: "Hakkımızda & İlkeler", description: "Topluluğumuzu ve değerlerimizi tanıyın" },
  { view: "yapilanma", label: "Yapılanma", description: "Organizasyon yapımız" },
  { view: "gonullu", label: "Gönüllü Ol", description: "Bize katılın" },
  { view: "iletisim", label: "İletişim", description: "Bize ulaşın" },
]

const categoryLinks: { view: ViewType; label: string; description: string; isSaha?: boolean }[] = [
  { view: "gundem", label: "Gündem", description: "Güncel olayların analizi" },
  { view: "tarih", label: "Tarih & Bellek", description: "Cumhuriyet tarihi" },
  { view: "hukuk", label: "Hukuk", description: "Hukuk ve adalet" },
  { view: "sanat", label: "Sanat & Kültür", description: "Kültür ve sanat" },
  { view: "bilim", label: "Bilim", description: "Bilim ve aydınlanma" },
  { view: "saha", label: "Saha", description: "Etkinlik ve eylemler", isSaha: true },
]

// Glassmorphism button styles for adaptive visibility on any background
// Dark background with strong shadow ensures visibility on both light and dark backgrounds
const glassButtonStyles = "rounded-full bg-gray-900/90 backdrop-blur-md border border-gray-700/50 shadow-xl hover:bg-gray-800/90 transition-all"

export function Navbar() {
  const { currentView, setCurrentView, isMenuOpen, setIsMenuOpen } = useNavigation()

  const handleNavigation = (view: ViewType) => {
    setCurrentView(view)
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between p-4 md:p-6">
        {/* Fixed Logo Branding Area - Always visible, top-left */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="flex items-center gap-3 group"
          aria-label="Ana sayfa"
        >
          <span 
            className="font-serif text-lg md:text-xl font-bold text-white transition-opacity group-hover:opacity-80 px-3 py-1.5 rounded-lg bg-gray-900/90 backdrop-blur-md border border-gray-700/50 shadow-xl"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.5)" }}
          >
            Asil Ruhlar
          </span>
        </button>

        {/* Right side buttons */}
        <div className="flex items-center gap-3">
          {/* Conditional Home Button - ONLY visible on inner pages, COMPLETELY HIDDEN on Landing Page */}
          {currentView !== "home" && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleNavigation("home")}
              className={`h-12 w-12 ${glassButtonStyles} text-white hover:text-white animate-in fade-in duration-300`}
              aria-label="Ana sayfaya dön"
            >
              <Home className="h-5 w-5" strokeWidth={2.5} />
            </Button>
          )}

          {/* Hamburger Menu Button - Glassmorphic style */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`h-12 w-12 ${glassButtonStyles} text-white hover:text-white`}
              >
                <Menu className="h-6 w-6" strokeWidth={2.5} />
                <span className="sr-only">Menüyü aç</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:w-[400px] bg-[#1a1a1a] backdrop-blur-xl border-l border-white/10 p-0 overflow-y-auto"
            >
              <SheetTitle className="sr-only">Navigasyon Menüsü</SheetTitle>
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center p-6 border-b border-white/10">
                  <button
                    type="button"
                    className="flex items-center gap-3"
                    onClick={() => handleNavigation("home")}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                      <Flame className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-serif text-xl font-bold text-white">
                      Asil Ruhlar
                    </span>
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 p-6 space-y-6">
                  {/* Section A: Corporate */}
                  <div>
                    <div className="flex items-center gap-2 mb-3 px-2">
                      <Building2 className="h-4 w-4 text-white/40" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
                        Kurumsal
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      {corporateLinks.map((link) => (
                        <button
                          key={link.view}
                          type="button"
                          onClick={() => handleNavigation(link.view)}
                          className="group flex flex-col gap-0.5 rounded-lg p-3 text-left transition-colors hover:bg-white/5"
                        >
                          <span className="text-base font-medium text-white group-hover:text-primary transition-colors">
                            {link.label}
                          </span>
                          <span className="text-xs text-white/40">
                            {link.description}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Section B: Categories */}
                  <div>
                    <div className="flex items-center gap-2 mb-3 px-2">
                      <Newspaper className="h-4 w-4 text-white/40" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
                        Yayın Alanları
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      {categoryLinks.map((link) => (
                        <button
                          key={link.view}
                          type="button"
                          onClick={() => handleNavigation(link.view)}
                          className="group flex flex-col gap-0.5 rounded-lg p-3 text-left transition-colors hover:bg-white/5"
                        >
                          <span className={`text-base font-medium transition-colors ${
                            link.isSaha 
                              ? "text-primary font-bold group-hover:text-primary/80" 
                              : "text-white group-hover:text-primary"
                          }`}>
                            {link.label}
                            {link.isSaha && (
                              <span className="ml-2 inline-flex items-center gap-1 text-xs">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                              </span>
                            )}
                          </span>
                          <span className="text-xs text-white/40">
                            {link.description}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </nav>

                {/* Footer CTA */}
                <div className="p-6 border-t border-white/10">
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={() => handleNavigation("gonullu")}
                  >
                    Bize Katıl
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
