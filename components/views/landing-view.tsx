"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { ImageWithLoading } from "@/components/ui/image-with-loading"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNavigation, ViewType } from "@/lib/navigation-context"

interface HeroData {
  title?: string
  description?: string
  image?: {
    _type: 'image'
    asset: {
      _ref: string
      _type: 'reference'
    }
    [key: string]: any
  }
  buttonText?: string
}

// Sanity kategori tipi
interface SanityCategory {
  _id: string
  title?: string
  description?: string
  slug?: { current?: string }
  image?: {
    _type: 'image'
    asset: { _ref: string; _type: 'reference' }
    [key: string]: unknown
  }
}

// Site settings'den hero verisini çeken fonksiyon
async function getHeroData(): Promise<HeroData | null> {
  try {
    const res = await fetch(`/api/site-settings`)
    if (!res.ok) return null
    const data = await res.json()
    if (!data) return null
    return {
      title: data.hero_title ?? data.heroTitle ?? null,
      description: data.hero_description ?? data.heroDescription ?? null,
      image: data.hero_image_url ? { asset: { _ref: data.hero_image_url } } : undefined,
      buttonText: data.hero_button_text ?? data.heroButtonText ?? null,
    }
  } catch (error) {
    console.error("Hero veri çekme hatası (Landing View):", error)
    return null
  }
}

// Categories: for now return empty and use fallbackCategories
async function getCategories(): Promise<SanityCategory[]> {
  return []
} 

// Fallback kategoriler (veri yoksa)
const fallbackCategories: { id: ViewType; title: string; headline: string; image: string; isSaha?: boolean }[] = [
  { id: "gundem", title: "Gündem", headline: "Güncel Olayların Derinlikli Analizi", image: "/images/category-gundem.jpg" },
  { id: "hukuk", title: "Hukuk & Adalet", headline: "Hukukun Üstünlüğü İçin Mücadele", image: "/images/category-hukuk.jpg" },
  { id: "tarih", title: "Tarih & Bellek", headline: "Geçmişi Anlamak, Geleceği İnşa Etmek", image: "/images/category-tarih.jpg" },
  { id: "bilim", title: "Bilim & Aydınlanma", headline: "Akıl ve Bilimin Işığında İlerleme", image: "/images/category-bilim.jpg" },
  { id: "saha", title: "Saha", headline: "Dayanışma ve Eylem Haberleri", image: "/images/category-saha.jpg", isSaha: true },
]

type CategoryItem = { id: ViewType; title: string; headline: string; image: string | null; isSaha?: boolean }

export function LandingView() {
  const { setCurrentView } = useNavigation()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [heroData, setHeroData] = useState<HeroData | null>(null)
  const [siteSettings, setSiteSettings] = useState<Awaited<ReturnType<typeof getSiteSettings>>>(null)
  const [categories, setCategories] = useState<CategoryItem[]>(fallbackCategories)
  const [categoriesLoading, setCategoriesLoading] = useState(true)

  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0)
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      )
      
      const cardWidth = container.scrollWidth / categories.length
      const newIndex = Math.round(container.scrollLeft / cardWidth)
      setActiveIndex(Math.min(newIndex, categories.length - 1))
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container && !categoriesLoading) {
      container.addEventListener("scroll", checkScroll)
      checkScroll()
      return () => container.removeEventListener("scroll", checkScroll)
    }
  }, [categoriesLoading, categories.length])

  // Sanity'den hero verisini çek
  useEffect(() => {
    async function fetchHeroData() {
      const data = await getHeroData()
      setHeroData(data)
    }
    fetchHeroData()
  }, [])

  // Site ayarlarını çek (logo, hero fallback vb.)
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

  useEffect(() => {
    async function fetchCategories() {
      const data = await getCategories()
      if (data && data.length > 0) {
        setCategories(
          data.map((cat) => {
            const slug = cat.slug?.current || cat._id
            const catImageUrl = cat.image ? urlFor(cat.image).width(600).height(400).format("webp").url() : null
            return {
              id: slug as ViewType,
              title: cat.title?.trim() || "Kategori",
              headline: cat.description?.trim() || "",
              image: catImageUrl,
              isSaha: slug === "saha",
            }
          })
        )
      }
      setCategoriesLoading(false)
    }
    fetchCategories()
  }, [])

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current
    if (container) {
      const cards = container.querySelectorAll("button")
      const cardWidth = cards[0]?.offsetWidth || 400
      const scrollAmount = direction === "left" ? -cardWidth - 24 : cardWidth + 24
      container.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  // Sanity'den gelen veriyi kullan, yoksa fallback değerler
  const data = heroData
  
  // Başlık: Hero veya Site Ayarları, yoksa v0 fallback
  const title = data?.title?.trim() || siteSettings?.title?.trim() || "Asil Ruhlar Topluluğu"
  // Açıklama: Hero veya Site Ayarları, yoksa v0 fallback
  const description = data?.description?.trim() || siteSettings?.description?.trim() || "\"Evvelce gidenlerin asil ruhları şad olsun.\""
  // Hero görseli: Önce Hero, sonra Site Ayarları heroImage, yoksa v0 fallback
  let imageUrl: string | null = null
  if (data?.image) {
    try {
      imageUrl = (data as any).image?.asset?._ref || null
    } catch (error) {
      console.error("Image URL oluşturma hatası (Landing View):", error)
    }
  }
  if (!imageUrl && (siteSettings as any)?.hero_image_url) {
    imageUrl = (siteSettings as any).hero_image_url
  }
  if (!imageUrl) {
    imageUrl = "/images/hero-ataturk.jpg"
  }
  // Logo: Site Ayarları varsa onu kullan, yoksa v0 fallback
  const logoUrl = (siteSettings as any)?.logo || "/images/community-logo.png"

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero — Asimetrik Split Layout */}
      <section className="min-h-[90vh] w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[90vh] md:min-h-[85vh]">
          {/* Sol: Tipografi ve mesaj (5 sütun) — mobilde altta */}
          <div className="md:col-span-5 flex flex-col justify-center px-6 py-12 md:py-16 md:pl-10 md:pr-8 lg:pl-16 lg:pr-12 order-2 md:order-1 bg-[#faf9f7]">
            <div className="max-w-xl">
              <div className="mb-8">
                <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0 rounded-lg overflow-hidden ring-1 ring-[#1e3a5f]/10">
                  <Image
                    src={logoUrl}
                    alt={title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0f172a] tracking-tight leading-[1.05] mb-6 text-balance">
                {title}
              </h1>
              <p className="font-serif text-lg md:text-xl text-stone-600 leading-relaxed mb-10 max-w-md">
                {description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-[#1e3a5f] hover:bg-[#152a47] text-white rounded-lg px-8 font-medium shadow-lg shadow-[#1e3a5f]/20 transition-colors"
                  onClick={() => setCurrentView("hakkimizda")}
                >
                  Keşfet
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-amber-600/80 text-amber-800 hover:bg-amber-50 rounded-lg px-8 font-medium transition-colors"
                  onClick={() => setCurrentView("gonullu")}
                >
                  Katıl
                </Button>
              </div>
            </div>
          </div>

          {/* Sağ: Büyük vitrin görseli (7 sütun) — mobilde üstte */}
          <div className="md:col-span-7 flex items-center justify-center p-6 md:p-8 lg:p-12 order-1 md:order-2 bg-[#faf9f7]">
            <div className="relative w-full max-w-4xl aspect-[4/3] md:aspect-auto md:min-h-[85vh] rounded-tr-[3rem] rounded-bl-[3rem] overflow-hidden shadow-2xl shadow-black/15 ring-1 ring-black/5">
              <ImageWithLoading
                src={imageUrl}
                alt={title}
                fill
                className="object-cover object-center"
                showPlaceholderOnly={!imageUrl}
                priority
                quality={90}
                sizes="(max-width: 768px) 100vw, 58vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kategori bölümü — Dikey dergi kapağı (3:4), başlık altta */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10 md:mb-14">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0f172a] mb-3 tracking-tight">
                Güncel İçeriklerimiz
              </h2>
              <p className="text-stone-600 leading-relaxed">
                Türk aydınlanmasının farklı boyutlarını keşfedin. Her alan, ortak değerlerimizi yaşatmak için bir kapı.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="h-11 w-11 rounded-full border-[#1e3a5f]/20 text-[#1e3a5f] hover:bg-[#1e3a5f]/5 disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="h-11 w-11 rounded-full border-[#1e3a5f]/20 text-[#1e3a5f] hover:bg-[#1e3a5f]/5 disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
              </Button>
            </div>
          </div>

          <div className="relative -mx-4 px-4">
            {categoriesLoading ? (
              <div className="flex items-center justify-center py-24 text-stone-500">
                Kategoriler yükleniyor...
              </div>
            ) : (
              <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {(categories || []).map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    onClick={() => setCurrentView(category.id)}
                    className="group flex-shrink-0 snap-start text-left w-[min(85vw,280px)]"
                  >
                    {/* Kart: 3:4 oran, görsel üstte */}
                    <div
                      className={`relative w-full aspect-[3/4] overflow-hidden rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                        category.isSaha ? "bg-[#1e3a5f]" : ""
                      }`}
                    >
                      {category.isSaha ? (
                        <>
                          <div className="absolute inset-0 opacity-10">
                            <div
                              className="absolute inset-0"
                              style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                              }}
                            />
                          </div>
                          <div className="absolute inset-0 flex flex-col justify-end p-5">
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-amber-400/90 text-[#0f172a] text-xs font-semibold uppercase tracking-wider">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#0f172a] animate-pulse" />
                              Canlı / Aktif
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-500">
                            <ImageWithLoading
                              src={category.image ?? undefined}
                              alt={category.title}
                              fill
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              showPlaceholderOnly={!category.image}
                              sizes="(max-width: 768px) 85vw, 280px"
                            />
                          </div>
                        </>
                      )}
                    </div>
                    {/* Başlık resmin altında — Apple News tarzı */}
                    <div className="pt-4 pb-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/90 mb-0.5">
                        {category.title}
                      </p>
                      <h3 className="font-serif text-lg font-bold text-[#0f172a] leading-snug group-hover:text-[#1e3a5f] transition-colors">
                        {category.headline}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {!categoriesLoading &&
              (categories || []).map((category, index) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    const container = scrollContainerRef.current
                    if (container) {
                      const cards = container.querySelectorAll("button")
                      const cardWidth = (cards[0] as HTMLElement)?.offsetWidth ?? 280
                      container.scrollTo({
                        left: index * (cardWidth + 24),
                        behavior: "smooth",
                      })
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-8 bg-[#1e3a5f]"
                      : "w-2 bg-stone-300 hover:bg-stone-400"
                  }`}
                  aria-label={`${category.title} kartına git`}
                />
              ))}
          </div>
        </div>
      </section>

      {/* Action Breaker — Lacivert + altın */}
      <section className="bg-[#1e3a5f] py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="font-serif text-xl md:text-2xl lg:text-3xl font-bold text-white text-center md:text-left tracking-tight">
              Sadece okumak yetmez, harekete geç.
            </p>
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-[#0f172a] font-semibold rounded-lg min-w-[180px] shadow-lg shadow-black/20 transition-colors"
              onClick={() => setCurrentView("gonullu")}
            >
              Bize Katıl
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
