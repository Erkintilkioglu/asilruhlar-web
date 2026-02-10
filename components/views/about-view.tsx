"use client"

import { useEffect, useState } from "react"
import { 
  Flame,
  Feather
} from "lucide-react"
import { PrinciplesSection } from "@/components/about/principles-section"

interface Symbol {
  title?: string
  description?: string
}

interface AboutPageData {
  mainTitle?: string
  mainDescription?: string
  whyTitle?: string
  whyDescription?: string
  manifestoTitle?: string
  manifestoDescription?: string
  symbols?: Symbol[]
  principles?: Array<{
    title?: string
    description?: string
  }>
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

// Site ayarlarını DB'den çeken fonksiyon
async function getAboutPageData(): Promise<AboutPageData | null> {
  try {
    const res = await fetch(`/api/site-settings`)
    if (!res.ok) return null
    const data = await res.json()
    return data as AboutPageData | null
  } catch (error) {
    console.error("AboutPage veri çekme hatası (AboutView):", error)
    return null
  }
}

export function AboutView() {
  const [aboutPageData, setAboutPageData] = useState<AboutPageData | null>(null)

  useEffect(() => {
    async function fetchAboutPageData() {
      const data = await getAboutPageData()
      setAboutPageData(data)
    }
    fetchAboutPageData()
  }, [])

  // Sanity'den gelen veriyi kullan, yoksa fallback değerler
  const data = aboutPageData
  
  // Ana başlık ve açıklama
  const mainTitle = data?.mainTitle?.trim() || "Asil Ruhlar Topluluğu"
  const mainDescription = data?.mainDescription?.trim() || "Türkiye Cumhuriyeti'nin kuruluş değerlerini, Atatürk ilke ve inkılaplarını yaşatmak ve gelecek nesillere aktarmak için bir araya gelen gönüllüler topluluğu."
  
  // Neden başlığı ve açıklaması
  const whyTitle = data?.whyTitle?.trim() || 'Neden "Asil Ruhlar"?'
  const whyDescription = data?.whyDescription?.trim() || `"Asil Ruhlar" ifadesi, bu topraklar için canını feda etmiş şehitlerimize, gazilerimize ve Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk'ün aziz hatırasına bir saygı selamıdır. Onların bıraktığı mirası yaşatmak, değerlerine sahip çıkmak ve gelecek nesillere aktarmak için bir araya geldik. Asalet; soyda değil, ruhta ve davranıştadır.`
  
  // Manifesto başlığı ve açıklaması
  const manifestoTitle = data?.manifestoTitle?.trim() || "Manifestomuz"
  const manifestoDescription = data?.manifestoDescription?.trim() || `Biz, Türkiye Cumhuriyeti'nin temellerini atan değerlere sahip çıkan, aklı ve bilimi rehber edinen, çağdaş uygarlık düzeyini hedefleyen bireylerden oluşan bir gönüllü topluluğuz.

Asil Ruhlar Topluluğu, Gazi Mustafa Kemal Atatürk'ün "Evvelce gidenlerin asil ruhları şad olsun" sözünden ilham alarak kurulmuştur. Bu topraklar için canını feda etmiş şehitlerimizin, gazilerimizin ve Cumhuriyetimizin kurucularının aziz hatırasına bir saygı selamıdır.

Amacımız; eleştirmek değil üretmek, bölmek değil birleştirmek, yıkmak değil inşa etmektir. Karanlığa sövmek yerine bir mum yakmayı tercih ediyoruz.

"Yurtta sulh, cihanda sulh" ilkesiyle hareket ediyor; bilimin aydınlığında, akıl ve mantığın rehberliğinde ilerliyoruz.`
  
  // Semboller: Sanity'den gelen veya fallback
  const symbols = data?.symbols && data.symbols.length > 0 
    ? data.symbols 
    : fallbackSymbols

  // İkonlar için mapping (ilk sembol Kanatlar, ikinci Meşale)
  const iconMap = [Feather, Flame]
  return (
    <div className="min-h-screen pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Hakkımızda
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            {mainTitle}
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground text-lg md:text-xl leading-relaxed">
            {mainDescription}
          </p>
        </div>

        {/* Manifesto Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
              {manifestoTitle}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {manifestoDescription.split('\n\n').map((paragraph, index) => {
                // Son paragrafı italic ve border ile göster
                const isLast = index === manifestoDescription.split('\n\n').length - 1
                const isQuote = paragraph.includes('"Yurtta sulh')
                
                if (isLast && isQuote) {
                  return (
                    <p key={index} className="font-medium text-foreground italic border-l-4 border-primary pl-4 py-2">
                      {paragraph}
                    </p>
                  )
                }
                return (
                  <p key={index}>
                    {paragraph}
                  </p>
                )
              })}
            </div>
          </div>
        </div>

        {/* Winged Torch Symbol Section */}
        <div className="max-w-5xl mx-auto mb-20">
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

        {/* Principles Section - Props ile veri gönder */}
        <PrinciplesSection principles={data?.principles} />
      </div>
    </div>
  )
}
