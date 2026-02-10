"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Flame } from "lucide-react"
import Link from "next/link"

const navLinks = [
  { href: "/", label: "Ana Sayfa", description: "Giriş sayfasına dön" },
  { href: "/hakkimizda#ilkeler", label: "İlkelerimiz", description: "Değerlerimiz ve misyonumuz" },
  { href: "/hakkimizda#yapilanma", label: "Yapılanma", description: "Organizasyon yapımız" },
  { href: "#iletisim", label: "İletişim", description: "Bize ulaşın" },
]

export function AboutNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between p-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Flame className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl font-bold text-foreground">
            Asil Ruhlar
          </span>
        </Link>

        {/* Hamburger Menu Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-12 w-12 rounded-full bg-muted hover:bg-muted/80"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Menüyü aç</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full sm:w-[400px] bg-[#1a1a1a] backdrop-blur-xl border-l border-white/10 p-0"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center p-6 border-b border-white/10">
                <Link
                  href="/"
                  className="flex items-center gap-3"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                    <Flame className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-serif text-xl font-bold text-white">
                    Asil Ruhlar
                  </span>
                </Link>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 p-6">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex flex-col gap-1 rounded-lg p-4 transition-colors hover:bg-white/5"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-lg font-medium text-white group-hover:text-primary transition-colors">
                        {link.label}
                      </span>
                      <span className="text-sm text-white/50">
                        {link.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </nav>

              {/* Footer CTA */}
              <div className="p-6 border-t border-white/10">
                <Button asChild className="w-full" size="lg">
                  <Link href="#katil" onClick={() => setIsOpen(false)}>
                    Bize Katıl
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
