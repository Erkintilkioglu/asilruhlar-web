"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  ArrowLeft, 
  Bold,
  Italic,
  List,
  Link2,
  Quote,
  ImageIcon,
} from "lucide-react"
import { useRouter } from "next/navigation"
// Using Postgres-backed API instead of Sanity
import { createPost } from "@/app/actions/create-post"

/** Sanity portable text blocks -> düz metin */
function blocksToText(blocks: { children?: { text?: string }[] }[] | undefined): string {
  if (!blocks?.length) return ""
  return blocks
    .map((b) => b.children?.map((c) => c.text ?? "").join("") ?? "")
    .join("\n")
}

const categories = [
  { value: "gundem", label: "Gündem" },
  { value: "tarih", label: "Tarih & Bellek" },
  { value: "hukuk", label: "Hukuk" },
  { value: "sanat", label: "Sanat & Kültür" },
  { value: "bilim", label: "Bilim" },
  { value: "saha", label: "Saha" },
]

const SANITY_POST_QUERY = `*[_id == $id][0]{
  title,
  mainImage,
  "mainImageRef": mainImage.asset._ref,
  content,
  "categorySlug": category->slug.current
}`

export function AdminEditorView() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const postId = searchParams.get('id')
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [content, setContent] = useState("")
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [imageAssetId, setImageAssetId] = useState<string | null>(null)
  const [isPublishing, setIsPublishing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [submitAction, setSubmitAction] = useState<"draft" | "published">("draft")

  useEffect(() => {
    if (postId) fetchPost(postId)
  }, [postId])

  const fetchPost = async (id: string) => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`)
      if (!res.ok) throw new Error("Fetch failed")
      const data = await res.json()
      if (!data) {
        alert("Yazı bulunamadı.")
        router.push("/admin/dashboard")
        return
      }
      setTitle(data.title ?? "")
      setCategory(data.category ?? "")
      setContent(data.content ?? "")
      setImageUrl(data.image_url ?? null)
      setImageAssetId(data.id ?? null)
    } catch (err) {
      console.error("Yazı yüklenirken hata:", err)
      alert("Yazı yüklenirken bir hata oluştu.")
    } finally {
      setIsLoading(false)
    }
  }


  return (
    <div className="min-h-screen bg-gray-100">
      {isLoading ? (
        <>
          <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="flex items-center justify-between px-6 py-4">
              <button
                type="button"
                onClick={() => router.push("/admin/dashboard")}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Panele Dön
              </button>
            </div>
          </header>
          <main className="max-w-4xl mx-auto p-6 md:p-8">
            <div className="text-center py-12">
              <p className="text-muted-foreground">Yazı yükleniyor...</p>
            </div>
          </main>
        </>
      ) : (
        <form id="admin-editor-form" action={createPost}>
          <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="flex items-center justify-between px-6 py-4">
              <button
                type="button"
                onClick={() => router.push("/admin/dashboard")}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Panele Dön
              </button>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  onClick={() => setSubmitAction("draft")}
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-gray-100 hover:bg-gray-200 text-gray-700 h-9 px-4"
                >
                  Taslağa Kaydet
                </button>
                <button
                  type="submit"
                  onClick={() => setSubmitAction("published")}
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 disabled:opacity-50"
                  disabled={isPublishing || isLoading}
                >
                  {isPublishing ? "Kaydediliyor..." : "Yayınla"}
                </button>
              </div>
            </div>
          </header>
          <main className="max-w-4xl mx-auto p-6 md:p-8 space-y-6">
          <input type="hidden" name="action" value={submitAction} readOnly />
          <input type="hidden" name="title" value={title} readOnly />
          <input type="hidden" name="content" value={content} readOnly />
          <input type="hidden" name="category" value={category} readOnly />
          <input type="hidden" name="id" value={postId ?? ""} readOnly />
          <input type="hidden" name="mainImageRef" value={imageAssetId ?? ""} readOnly />
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base font-semibold">
              Başlık
            </Label>
            <Input
              id="title"
              placeholder="Yazınızın başlığını girin..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mainImage" className="text-base font-semibold">
              Kapak Görseli
            </Label>
            <input
              type="file"
              id="mainImage"
              name="mainImage"
              accept="image/*"
              className="block w-full text-sm text-muted-foreground file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
            />
            {imageUrl && (
              <div className="relative mt-2 aspect-video max-w-md overflow-hidden rounded-lg border border-border">
                <img src={imageUrl} alt="Kapak önizleme" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="category" className="text-base font-semibold">
              Kategori
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Kategori seçin" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="content" className="text-base font-semibold">
              İçerik
            </Label>
            <Card className="border-b-0 rounded-b-none">
              <CardContent className="p-2">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Bold className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Italic className="h-4 w-4" />
                  </Button>
                  <div className="w-px h-6 bg-gray-200 mx-1" />
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <List className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Quote className="h-4 w-4" />
                  </Button>
                  <div className="w-px h-6 bg-gray-200 mx-1" />
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Link2 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Textarea
              id="content"
              placeholder="Yazınızın içeriğini buraya yazın...

Cumhuriyet değerleri üzerine düşüncelerinizi, analizlerinizi ve araştırmalarınızı paylaşın. Topluluk üyelerimiz içeriklerinizi sabırsızlıkla bekliyor."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[400px] rounded-t-none border-t-0 resize-none text-base leading-relaxed"
            />
          </div>
          </main>
        </form>
      )}
    </div>
  )
}
