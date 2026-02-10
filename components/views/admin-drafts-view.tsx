"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Flame, Edit, LogOut, FileText } from "lucide-react"
import { useRouter } from "next/navigation"

interface DraftPost {
  id: string
  title?: string | null
  image_url?: string | null
}

export function AdminDraftsView() {
  const router = useRouter()
  const [drafts, setDrafts] = useState<DraftPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchDrafts()
  }, [])

  const fetchDrafts = async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/posts?status=draft`)
      if (!res.ok) throw new Error('Fetch failed')
      const data = await res.json()
      setDrafts(data ?? [])
    } catch (err) {
      console.error("Taslaklar yüklenirken hata:", err)
      alert("Taslaklar yüklenirken bir hata oluştu.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (id: string) => {
    router.push(`/admin/editor?id=${encodeURIComponent(id)}`)
  }

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar - admin-dashboard ile aynı yapı */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Flame className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold text-foreground block font-serif">
                Asil Ruhlar
              </span>
              <span className="text-xs text-muted-foreground">Yönetim Paneli</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => router.push("/admin/dashboard")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-muted-foreground hover:bg-gray-100 hover:text-foreground transition-colors"
              >
                <FileText className="h-5 w-5" />
                Yazılar
              </button>
            </li>
            <li>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left bg-primary/10 text-primary font-medium"
              >
                <FileText className="h-5 w-5" />
                Taslaklar
              </button>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Çıkış
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Taslaklar</h1>
            <p className="text-muted-foreground">
              Yayınlanmamış yazılarınızı buradan düzenleyebilirsiniz.
            </p>
          </div>
          <Button onClick={() => router.push("/admin/editor")}>
            Yeni Yazı
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">
                      Kapak
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">
                      Başlık
                    </th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">
                      İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-6 py-8 text-center text-muted-foreground"
                      >
                        Taslaklar yükleniyor...
                      </td>
                    </tr>
                  ) : drafts.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-6 py-8 text-center text-muted-foreground"
                      >
                        Henüz taslak bulunmuyor.
                      </td>
                    </tr>
                  ) : (
                    drafts.map((draft) => (
                      <tr
                        key={draft._id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          {draft.image_url ? (
                            <div className="h-12 w-16 rounded overflow-hidden bg-gray-200">
                              <img src={draft.image_url} alt="" className="h-full w-full object-cover" />
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">
                              Resimsiz
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-foreground line-clamp-1">
                            {draft.title || "Başlıksız"}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleEdit(draft._id)}
                            >
                              <Edit className="h-4 w-4" />
                              <span className="sr-only">Düzenle</span>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
