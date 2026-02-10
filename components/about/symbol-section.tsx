"use client"

import { useEffect, useState } from "react"
import { Flame, Feather } from "lucide-react"

interface Symbol {
  title?: string
  description?: string
}

interface AboutPageData {
  whyTitle?: string
  whyDescription?: string
  symbols?: Symbol[]
}

// Fallback semboller
const fallbackSymbols = [
  {
    title: "Kanatlar",
    description: "Şehitlerimizin ruhlarını, maneviyatı ve yüceliğe ulaşma arzusunu temsil eder. Gökyüzüne yükselen ruhların sembolüdür.",
  },
  {
    title: "Meşale",
    description: "Aydınlanmayı, bilimin ışığını ve Cumhuriyetimizin parlak geleceğini simgeler. Karanlığa karşı yanan sönmez ateştir.",
  },
]

export function SymbolSection() {
  // Use fallback symbols
  const whyTitle = 'Neden "Asil Ruhlar"?'
  const whyDescription = `"Asil Ruhlar" ifadesi, bu topraklar için canını feda etmiş şehitlerimize, gazilerimize ve Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk'ün aziz hatırasına bir saygı selamıdır. Onların bıraktığı mirası yaşatmak, değerlerine sahip çıkmak ve gelecek nesillere aktarmak için bir araya geldik. Asalet; soyda değil, ruhta ve davranıştadır.`
  
  // Use fallback symbols
  const symbols = fallbackSymbols

  // İkonlar için mapping (ilk sembol Kanatlar, ikinci Meşale)
  const iconMap = [Feather, Flame]

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - The Name */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
              İsmin Anlamı
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              {whyTitle}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {whyDescription.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="font-medium text-foreground italic border-l-4 border-primary pl-4">
                "Ölürsem şehit, kalırsam gazi olacağım." anlayışıyla yola çıkan 
                kahramanlarımızın ruhları bizimle.
              </p>
            </div>
          </div>

          {/* Right Column - The Symbol Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-card to-secondary/30 rounded-2xl p-8 md:p-10 border border-border shadow-lg">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold uppercase tracking-wider mb-6">
                Sembolümüz
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
                Kanatlı Meşale
              </h3>

              {/* Symbol breakdown - Dinamik döngü */}
              <div className="space-y-6">
                {symbols.map((symbol, index) => {
                  const Icon = iconMap[index] || Flame
                  const iconBgClass = index === 0 ? 'bg-primary/10' : 'bg-accent/20'
                  const iconColorClass = index === 0 ? 'text-primary' : 'text-accent-foreground'
                  
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBgClass}`}>
                        <Icon className={`h-6 w-6 ${iconColorClass}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {symbol.title || `Sembol ${index + 1}`}
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {symbol.description || ''}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Combined Symbol Visual */}
              <div className="mt-8 pt-8 border-t border-border flex items-center justify-center">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Flame className="h-10 w-10 text-primary" />
                  </div>
                  <Feather className="absolute -left-4 top-2 h-6 w-6 text-primary/60 -rotate-45" />
                  <Feather className="absolute -right-4 top-2 h-6 w-6 text-primary/60 rotate-45 scale-x-[-1]" />
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 -top-4 -right-4 h-full w-full rounded-2xl bg-primary/5" />
          </div>
        </div>
      </div>
    </section>
  )
}
