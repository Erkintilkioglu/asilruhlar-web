"use client"

import { useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { ImageWithLoading } from "@/components/ui/image-with-loading"

interface HeroData {
  title?: string
  description?: string
  image?: {
    _type: 'image'
    asset: {
      _ref: string
      _type: 'reference'
    }
    [key: string]: any // Sanity image objesi ekstra alanlar içerebilir
  }
  buttonText?: string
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
    console.error("Hero veri çekme hatası:", error)
    return null
  }
}

export function HeroSection() {
  const [heroData, setHeroData] = useState<HeroData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchHeroData() {
      const data = await getHeroData()
      setHeroData(data)
      setLoading(false)
    }
    fetchHeroData()
  }, [])

  // Sanity'den gelen veriyi kullan, yoksa fallback değerler
  const data = heroData
  
  // Başlık: Sanity'den gelen title veya fallback
  const title = data?.title?.trim() || "Hoşgeldiniz"

  const description = data?.description?.trim() || "Sitemize hoş geldiniz"
  
  // Resim: site-settings'den gelen hero_image_url kullan
  let imageUrl: string | null = null
  const rawImage = (data as any)?.hero_image_url || (data as any)?.image?.asset?._ref
  if (rawImage) imageUrl = typeof rawImage === 'string' ? rawImage : null
  
  // Buton yazısı: Sanity'den gelen buttonText veya null
  const buttonText = data?.buttonText?.trim() || null

  if (loading) {
    return (
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden bg-muted">
        <div className="absolute inset-0">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-6 md:px-12 lg:px-16">
          <div className="max-w-2xl space-y-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-12 w-96 max-w-full" />
            <Skeleton className="h-6 w-80 max-w-full" />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithLoading
          src={imageUrl ?? undefined}
          alt={title}
          fill
          className="object-cover object-top"
          showPlaceholderOnly={!imageUrl}
          priority
          quality={90}
          sizes="100vw"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Content - Center Left Positioned */}
      <div className="relative h-full flex flex-col justify-center px-6 md:px-12 lg:px-16">
        <div className="max-w-2xl">
          {/* Community Name with Torch Icon */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/90 backdrop-blur-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 md:h-6 md:w-6 text-white"
              >
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
              </svg>
            </div>
          </div>
          
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4 text-balance">
            {title}
          </h1>

          {/* Slogan */}
          <p className="font-serif text-lg md:text-xl lg:text-2xl text-white/90 italic mb-6">
            {description}
          </p>

          {/* Button (if hero_button_text exists) */}
          {buttonText && (
            <button
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              {buttonText}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
