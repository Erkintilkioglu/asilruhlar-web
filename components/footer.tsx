"use client"

import { useState, useEffect } from "react"
import { Twitter, Instagram } from "lucide-react"
import { useNavigation } from "@/lib/navigation-context"

export function Footer() {
  const { setCurrentView, currentView } = useNavigation()
  const [siteSettings, setSiteSettings] = useState<any>(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/api/site-settings')
        if (!res.ok) return
        const data = await res.json()
        setSiteSettings(data)
      } catch (err) {
        console.error('site settings fetch error', err)
      }
    })()
  }, [])

  // v0 fallback: Sanity'de yoksa mevcut statik değerler
  const footerTitle = siteSettings?.footerShortTitle?.trim() || "Asil Ruhlar"
  const footerDescription = siteSettings?.footerDescription?.trim() || "Türkiye Cumhuriyeti'nin kuruluş değerlerini yaşatmak için bir araya gelen gönüllüler topluluğu."
  const twitterUrl = siteSettings?.twitter_url || null
  const instagramUrl = siteSettings?.instagram_url || null

  const socialLinks: { href: string; icon: typeof Twitter; label: string }[] = []
  if (twitterUrl) socialLinks.push({ href: twitterUrl, icon: Twitter, label: "Twitter" })
  if (instagramUrl) socialLinks.push({ href: instagramUrl, icon: Instagram, label: "Instagram" })

  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <button
              type="button"
              onClick={() => setCurrentView("home")}
              className="flex items-center gap-3 mb-4 group"
            >
              <span 
                className="font-serif text-xl font-bold text-foreground transition-opacity group-hover:opacity-80 px-3 py-1.5 rounded-lg bg-gray-900/90 backdrop-blur-md border border-gray-700/50 shadow-xl"
              >
                {footerTitle}
              </span>
            </button>
            <p className="text-sm text-muted-foreground">
              {footerDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Hızlı Bağlantılar</h4>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setCurrentView("hakkimizda")}
                className={`text-sm text-left transition-colors ${currentView === "hakkimizda" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                Hakkımızda
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("yapilanma")}
                className={`text-sm text-left transition-colors ${currentView === "yapilanma" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                Yapılanma
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("gonullu")}
                className={`text-sm text-left transition-colors ${currentView === "gonullu" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                Gönüllü Ol
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("iletisim")}
                className={`text-sm text-left transition-colors ${currentView === "iletisim" ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                İletişim
              </button>
            </div>
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div>
              <h4 className="font-semibold text-foreground mb-4">Bizi Takip Edin</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Asil Ruhlar Topluluğu © {new Date().getFullYear()}. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Bu bir sivil toplum inisiyatifidir. Herhangi bir siyasi parti ile bağlantısı yoktur.
          </p>
        </div>
      </div>
    </footer>
  )
}
