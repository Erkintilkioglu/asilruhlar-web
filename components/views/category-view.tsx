"use client"

import Image from "next/image"
import Link from "next/link"
import { ImageWithLoading } from "@/components/ui/image-with-loading"
import { Calendar, Clock, ArrowRight, ImageIcon } from "lucide-react"
import { ViewType } from "@/lib/navigation-context"
import { useState, useEffect } from "react"
import { formatDistanceToNow } from "date-fns"
import { tr } from "date-fns/locale"

interface Post {
  id: string
  title: string
  slug: string
  category: string
  content: string
  image_url: string | null
  created_at: string
}

const formatDate = (dateString: string) => {
  try {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  } catch (error) {
    console.error('Date formatting error:', error)
    return "Tarih yok"
  }
}

const calculateReadTime = (content: string) => {
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  return `${minutes} dk`
}

const categoryConfig: Record<string, { 
  title: string
  subtitle: string
  description: string
  image: string
}> = {
  gundem: {
    title: "Gündem",
    subtitle: "Güncel Olayların Derinlikli Analizi",
    description: "Türkiye ve dünya gündemini Cumhuriyet değerleri perspektifinden değerlendiren yazılar ve analizler.",
    image: "/images/category-gundem.jpg",
  },
  tarih: {
    title: "Tarih ve Bellek",
    subtitle: "Geçmişi Anlamak, Geleceği İnşa Etmek",
    description: "Cumhuriyet tarihi, Kurtuluş Savaşı, inkılaplar ve toplumsal hafızamızı yaşatan içerikler.",
    image: "/images/category-tarih.jpg",
  },
  hukuk: {
    title: "Hukuk ve Adalet",
    subtitle: "Hukukun Üstünlüğü İçin Mücadele",
    description: "Anayasa, temel haklar, yargı bağımsızlığı ve hukuk devleti ilkesine dair yazılar.",
    image: "/images/category-hukuk.jpg",
  },
  sanat: {
    title: "Sanat ve Kültür",
    subtitle: "Çağdaş Uygarlığın Estetik Boyutu",
    description: "Edebiyat, müzik, sinema, tiyatro ve görsel sanatlar üzerine içerikler.",
    image: "/images/category-bilim.jpg",
  },
  bilim: {
    title: "Bilim ve Aydınlanma",
    subtitle: "Akıl ve Bilimin Işığında İlerleme",
    description: "Bilimsel düşünce, teknoloji, eğitim ve aydınlanma değerleri üzerine yazılar.",
    image: "/images/category-bilim.jpg",
  },
  saha: {
    title: "Saha",
    subtitle: "Dayanışma ve Eylem Haberleri",
    description: "Topluluk etkinlikleri, dayanışma çalışmaları ve saha faaliyetlerinin haberleri.",
    image: "/images/category-saha.jpg",
  },
}

// Göreceli zaman formatlama fonksiyonu - "X dakika önce" formatında
const formatRelativeTime = (dateString: string) => {
  try {
    const date = new Date(dateString)
    return formatDistanceToNow(date, { 
      addSuffix: true, 
      locale: tr 
    })
  } catch (error) {
    console.error('Date formatting error:', error)
    return "Yakın zamanda"
  }
}

interface CategoryViewProps {
  category: string
}

export function CategoryView({ category }: CategoryViewProps) {
  const config = categoryConfig[category] || categoryConfig.gundem
  const isSaha = category === "saha"
  const [articles, setArticles] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [categoryData, setCategoryData] = useState<{
    title: string | null
    description: string | null
    imageUrl: string | null
  } | null>(null)

  // For now use static category config; DB-backed categories can be added later
  useEffect(() => {
    setCategoryData(null)
  }, [category])

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/posts?category=${encodeURIComponent(category)}`)
        if (!res.ok) throw new Error('Fetch failed')
        const data = await res.json()
        setArticles(
          (data ?? [])
            .map((d: any) => ({
              id: d.id,
              title: d.title ?? "",
              slug: d.id,
              category,
              content: d.content ?? "",
              image_url: d.image_url ?? null,
              created_at: d.created_at,
            }))
        )
      } catch (err) {
        console.error("Yazılar yüklenirken hata:", err)
        setError("Yazılar yüklenirken bir hata oluştu.")
        setArticles([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchPosts()
  }, [category])

  const heroImageSrc =
    categoryData?.imageUrl || config.image || null
  const heroTitle = categoryData?.title || config.title
  const heroDescription = categoryData?.description || config.description

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#faf9f7]">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero — Floating Magazine Cover */}
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl ring-1 ring-black/5 mb-16 min-h-[400px] h-[50vh] max-h-[520px]">
          {isSaha ? (
            <div className="absolute inset-0 bg-[#1e3a5f]">
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
              </div>
            </div>
          ) : heroImageSrc ? (
            <>
              <div className="absolute inset-0">
                <ImageWithLoading
                  src={heroImageSrc}
                  alt={heroTitle}
                  fill
                  className="object-cover object-center"
                  showPlaceholderOnly={false}
                  priority
                  sizes="(max-width: 768px) 100vw, 1152px"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/90 via-[#1e3a5f]/70 to-stone-700/80">
              <div className="absolute inset-0 opacity-20">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fillOpacity='0.08' fillRule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20m40 20V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
              </div>
            </div>
          )}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-16">
            <div className="flex items-center gap-3 mb-3">
              <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                isSaha ? "bg-amber-400/90 text-[#0f172a]" : "bg-white/20 text-white backdrop-blur-sm"
              }`}>
                {heroTitle}
              </span>
              {isSaha && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                  Canlı / Aktif
                </span>
              )}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-2 text-balance leading-tight">
              {config.subtitle}
            </h1>
            <p className="text-white/90 max-w-2xl text-lg">
              {heroDescription}
            </p>
          </div>
        </div>

        {/* Bölüm başlığı */}
        <div className="mb-10">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#0f172a] tracking-tight">
            {heroTitle} Yazıları
          </h2>
          <p className="text-stone-600 mt-1">Son eklenen içerikler</p>
        </div>

        {isLoading && (
          <div className="text-center py-16">
            <p className="text-stone-500">Yazılar yükleniyor...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-16">
            <p className="text-destructive">{error}</p>
          </div>
        )}

        {!isLoading && !error && articles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-stone-500">Bu kategoride henüz yazı bulunmamaktadır.</p>
          </div>
        )}

        {!isLoading && !error && articles.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => {
              const excerpt = article.content.length > 150
                ? article.content.substring(0, 150) + "..."
                : article.content

              return (
                <Link key={article.id} href={`/${article.slug}`} className="group block">
                  <article className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    {/* Görsel — Dergi oranı, rounded-2xl */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
                      {isSaha ? (
                        <div className="absolute inset-0 bg-[#1e3a5f]/10 flex items-center justify-center">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f]/20">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-7 w-7 text-[#1e3a5f]"
                            >
                              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                            </svg>
                          </div>
                        </div>
                      ) : article.image_url ? (
                        <ImageWithLoading
                          src={article.image_url}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-stone-200 flex items-center justify-center">
                          <ImageIcon className="h-12 w-12 text-stone-400" />
                        </div>
                      )}
                      {isSaha && (
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#1e3a5f] text-white text-xs font-semibold">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                            Saha
                          </span>
                        </div>
                      )}
                    </div>

                    {/* İçerik — Dergi tipografisi */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(article.created_at)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {calculateReadTime(article.content)}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#0f172a] mb-2 group-hover:text-[#1e3a5f] transition-colors line-clamp-2 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 flex-1 mb-4">
                        {excerpt}
                      </p>
                      <span className="inline-flex items-center text-sm font-medium text-[#1e3a5f] group-hover:underline">
                        Devamını Oku
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
