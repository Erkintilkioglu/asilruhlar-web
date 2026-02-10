"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { X, ArrowRight } from "lucide-react"
import { useNavigation } from "@/lib/navigation-context"
import { ImageWithLoading } from "@/components/ui/image-with-loading"

const AUTO_CLOSE_MS = 16000

interface Post {
  id: string
  title: string
  content: string
  image_url: string | null
  category: string
}

export function FeaturedToast() {
  const { setCurrentView } = useNavigation()
  const [isVisible, setIsVisible] = useState(false)
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const handleDismiss = useCallback(() => {
    setIsVisible(false)
    sessionStorage.setItem("featured-toast-dismissed", "true")
  }, [])

  useEffect(() => {
    const dismissed = sessionStorage.getItem("featured-toast-dismissed")
    if (dismissed === "true") return

    const fetchLatestPost = async () => {
      setIsLoading(true)
      try {
        const res = await fetch(`/api/posts`)
        if (!res.ok) throw new Error('Fetch failed')
        const list = await res.json()
        const data = (list && list.length > 0) ? list[0] : null
        if (data) {
          setPost({
            id: data.id,
            title: data.title ?? "",
            content: data.content ?? "",
            image_url: data.image_url ?? null,
            category: data.category ?? "",
          })
          setTimeout(() => setIsVisible(true), 2000)
        }
      } catch (err) {
        console.error("Featured post fetch error:", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchLatestPost()
  }, [])

  // Açıldıktan 16 saniye sonra otomatik kapat
  useEffect(() => {
    if (!isVisible) return
    const t = setTimeout(handleDismiss, AUTO_CLOSE_MS)
    return () => clearTimeout(t)
  }, [isVisible, handleDismiss])

  const handleRead = () => {
    if (post) {
      // Kategori sayfasına yönlendir
      setCurrentView(post.category as any)
      handleDismiss()
    }
  }

  // Yükleme sırasında veya post yoksa göster
  if (isLoading || !post || !isVisible) return null

  // İçerikten özet oluştur (ilk 100 karakter)
  const summary = post.content.length > 100 
    ? post.content.substring(0, 100) + '...'
    : post.content

  return (
    <div
      className="fixed bottom-6 right-6 z-50 max-w-sm animate-in slide-in-from-bottom-5 fade-in duration-300"
      role="dialog"
      aria-labelledby="featured-title"
    >
      <div className="bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50 bg-muted/30">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Öne Çıkan
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={handleDismiss}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Kapat</span>
          </Button>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Öne Çıkan Yazı</p>
          
          {/* Resim varsa göster */}
          {post.image_url && (
            <div className="relative w-full h-32 mb-3 rounded-lg overflow-hidden">
              <ImageWithLoading
                src={post.image_url}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
          )}
          
          <h3
            id="featured-title"
            className="font-serif text-lg font-bold text-foreground mb-2 line-clamp-2"
          >
            {post.title}
          </h3>
          
          {summary && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {summary}
            </p>
          )}
          
          <Button size="sm" className="w-full group" onClick={handleRead}>
            İncele
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}
