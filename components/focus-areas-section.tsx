"use client"

import Link from "next/link"
import { ImageWithLoading } from "@/components/ui/image-with-loading"
import { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CategoryType {
  id: string
  title: string
  headline: string
  image: string | null
  href: string
  isSaha?: boolean
}

const fallbackCategories: CategoryType[] = [
  { id: "gundem", title: "Gündem", headline: "Güncel Olayların Derinlikli Analizi", image: "/images/category-gundem.jpg", href: "/kategori/gundem" },
  { id: "hukuk", title: "Hukuk & Adalet", headline: "Hukukun Üstünlüğü İçin Mücadele", image: "/images/category-hukuk.jpg", href: "/kategori/hukuk" },
  { id: "tarih", title: "Tarih & Bellek", headline: "Geçmişi Anlamak, Geleceği İnşa Etmek", image: "/images/category-tarih.jpg", href: "/kategori/tarih" },
  { id: "bilim", title: "Bilim & Aydınlanma", headline: "Akıl ve Bilimin Işığında İlerleme", image: "/images/category-bilim.jpg", href: "/kategori/bilim" },
  { id: "saha", title: "Saha", headline: "Dayanışma ve Eylem Haberleri", image: "/images/category-saha.jpg", href: "/kategori/saha", isSaha: true },
]

export function FocusAreasSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [categoriesLoading, setCategoriesLoading] = useState(false)

  const categories = fallbackCategories

  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (container && categories.length > 0) {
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
    if (container) {
      container.addEventListener("scroll", checkScroll)
      checkScroll()
      return () => container.removeEventListener("scroll", checkScroll)
    }
  }, [categories.length])

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current
    if (container) {
      const cardWidth = container.querySelector("a")?.offsetWidth || 400
      const scrollAmount = direction === "left" ? -cardWidth - 24 : cardWidth + 24
      container.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Güncel İçeriklerimiz
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Türk aydınlanmasının farklı boyutlarını keşfedin. Her alan, ortak değerlerimizi yaşatmak için bir kapı.
            </p>
          </div>
          
          {/* Navigation Arrows - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="h-12 w-12 rounded-full border-border/50 disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="h-12 w-12 rounded-full border-border/50 disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="relative -mx-4 px-4">
          {categoriesLoading ? (
            <div className="flex items-center justify-center py-24 text-muted-foreground">
              Kategoriler yükleniyor...
            </div>
          ) : (
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className={`group relative flex-shrink-0 overflow-hidden rounded-2xl snap-start ${
                  category.isSaha ? "bg-primary" : ""
                }`}
                style={{ width: "min(85vw, 500px)", height: "400px" }}
              >
                {category.isSaha ? (
                  <>
                    {/* Saha Card - Solid Red Background */}
                    <div className="absolute inset-0 opacity-10">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-block w-fit px-3 py-1 rounded-full bg-white text-primary text-xs font-semibold uppercase tracking-wider">
                          {category.title}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                          Canlı / Aktif
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl font-bold text-white group-hover:text-white/90 transition-colors">
                        {category.headline}
                      </h3>
                      <p className="mt-2 text-white/80 text-sm md:text-base max-w-lg">
                        Sadece yazmıyoruz, sahada da varız. Topluluk etkinlikleri ve dayanışma haberleri.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Regular Cards with Images */}
                    <ImageWithLoading
                      src={category.image ?? undefined}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      showPlaceholderOnly={!category.image}
                      sizes="(max-width: 768px) 85vw, 500px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                      <span className="inline-block w-fit px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-3">
                        {category.title}
                      </span>
                      <h3 className="font-serif text-2xl md:text-3xl font-bold text-white group-hover:text-white/90 transition-colors">
                        {category.headline}
                      </h3>
                    </div>
                  </>
                )}
              </Link>
            ))}
          </div>
          )}
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {!categoriesLoading && categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                const container = scrollContainerRef.current
                if (container) {
                  const cardWidth = container.querySelector("a")?.offsetWidth || 400
                  container.scrollTo({
                    left: index * (cardWidth + 24),
                    behavior: "smooth",
                  })
                }
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-primary"
                  : "w-2 bg-border hover:bg-muted-foreground/50"
              }`}
              aria-label={`${category.title} kartına git`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
