"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  FileText, 
  PlusCircle, 
  Settings, 
  LogOut, 
  Flame,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Tag
} from "lucide-react"
import { useRouter } from "next/navigation"

interface Post {
  id: string
  title: string
  category: string
  content: string
  image_url: string | null
  created_at: string
}

type AdminTab = "articles" | "new" | "drafts" | "settings"

const categoryLabels: Record<string, string> = {
  gundem: "Gündem",
  tarih: "Tarih & Bellek",
  hukuk: "Hukuk",
  sanat: "Sanat & Kültür",
  bilim: "Bilim",
  saha: "Saha",
}

export function AdminDashboardView() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<AdminTab>("articles")
  const [articles, setArticles] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/posts`)
      if (!res.ok) throw new Error('Fetch failed')
      const data = await res.json()
      setArticles(
        (data ?? []).map((d: any) => ({
          id: d.id,
          title: d.title ?? "",
          category: d.category ?? "",
          content: d.content ?? "",
          image_url: d.image_url ?? null,
          created_at: d.created_at,
        }))
      )
    } catch (err) {
      console.error("Yazılar yüklenirken hata:", err)
      alert("Yazılar yüklenirken bir hata oluştu.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Bu yazıyı silmek istediğinizden emin misiniz?")) {
      try {
        const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
        if (!res.ok) throw new Error('Delete failed')
        setArticles(articles.filter((a) => a.id !== id))
      } catch (err) {
        console.error("Silme hatası:", err)
        alert("Silme sırasında bir hata oluştu.")
      }
    }
  }

  const handleEdit = (id: string) => {
    router.push(`/admin/editor?id=${id}`)
  }

  const handleLogout = () => {
    router.push("/")
  }

  const sidebarItems = [
    { id: "articles" as AdminTab, label: "Yazılar", icon: FileText },
    { id: "new" as AdminTab, label: "Yeni Ekle", icon: PlusCircle },
    { id: "drafts" as AdminTab, label: "Taslaklar", icon: FileText },
    { id: "settings" as AdminTab, label: "Ayarlar", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Flame className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-foreground block">
                Asil Ruhlar
              </span>
              <span className="text-xs text-muted-foreground">Yönetim Paneli</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {sidebarItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (item.id === "new") {
                      router.push("/admin/editor")
                    } else if (item.id === "drafts") {
                      router.push("/admin/drafts")
                    } else if (item.id === "settings") {
                      router.push("/admin/settings")
                    } else {
                      setActiveTab(item.id)
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-gray-100 hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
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

      {/* Main Content */}
      <main className="flex-1 p-8">
        {activeTab === "articles" && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Yazılar</h1>
                <p className="text-muted-foreground">Tüm içeriklerinizi buradan yönetin.</p>
              </div>
              <Button onClick={() => router.push("/admin/editor")}>
                <PlusCircle className="h-4 w-4 mr-2" />
                Yeni Yazı
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Toplam Yazı</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{articles.length}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Kategoriler</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">
                    {new Set(articles.map(a => a.category)).size}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Resimli Yazılar</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-green-600">
                    {articles.filter(a => a.image_url).length}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Articles Table */}
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Başlık</th>
                        <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Kategori</th>
                        <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Durum</th>
                        <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Tarih</th>
                        <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Görüntülenme</th>
                        <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody>
                      {isLoading ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                            Yazılar yükleniyor...
                          </td>
                        </tr>
                      ) : articles.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                            Henüz yazı bulunmamaktadır.
                          </td>
                        </tr>
                      ) : (
                        articles.map((article) => (
                          <tr key={article.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <p className="font-medium text-foreground line-clamp-1">{article.title}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                                <Tag className="h-3 w-3" />
                                {article.category}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Yayında
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {new Date(article.created_at).toLocaleDateString("tr-TR")}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                                <Eye className="h-3 w-3" />
                                {article.image_url ? "Resimli" : "Resimsiz"}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleEdit(article.id)}
                                >
                                  <Edit className="h-4 w-4" />
                                  <span className="sr-only">Düzenle</span>
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-destructive hover:text-destructive"
                                  onClick={() => handleDelete(article.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                  <span className="sr-only">Sil</span>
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
          </>
        )}

        {activeTab === "settings" && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Ayarlar sayfasına yönlendiriliyorsunuz...</p>
            <Button onClick={() => router.push("/admin/settings")}>
              Ayarlar Sayfasına Git
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
