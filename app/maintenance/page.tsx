"use client"

import { Wrench, Instagram, Twitter } from "lucide-react"

// Sosyal medya linkleri Sanity site ayarları eklenene kadar boş
const socials = { instagram_url: null as string | null, twitter_url: null as string | null }

export default function MaintenancePage() {
  const links = []
  if (socials.instagram_url) links.push({ href: socials.instagram_url, icon: Instagram, label: "Instagram" })
  if (socials.twitter_url) links.push({ href: socials.twitter_url, icon: Twitter, label: "X (Twitter)" })

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted/30 px-4">
      <div className="flex flex-col items-center text-center max-w-md">
        <div className="mb-8 p-5 rounded-2xl bg-primary/10 text-primary">
          <Wrench className="h-16 w-16" strokeWidth={1.5} />
        </div>
        <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
          Bakımdayız
        </h1>
        <p className="text-muted-foreground mb-10 leading-relaxed">
          Sitemizi güncelliyoruz, yakında döneceğiz.
        </p>
        {links.length > 0 && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Bizi takip edin:</span>
            <div className="flex gap-3">
              {links.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
