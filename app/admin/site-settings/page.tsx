"use client"

import React, { useEffect, useState } from "react"
import { ImageUpload } from "@/components/ui/image-upload"
import { Save, LayoutGrid, Globe, Loader2, CheckCircle2, AlertCircle } from "lucide-react"

type SiteSettings = {
  id?: string
  title?: string
  subtitle?: string
  meta_description?: string
  hero_image_url?: string | null
}

export default function SiteSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({})
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, text: string | null }>({ type: null, text: null })

  useEffect(() => {
    fetch("/api/site-settings")
      .then((r) => r.json())
      .then((data) => setSettings(data || {}))
      .catch(() => setSettings({}))
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setStatus({ type: null, text: null })
    
    try {
      const res = await fetch("/api/site-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })
      if (!res.ok) throw new Error("Kaydedilemedi")
      
      const updated = await res.json()
      setSettings(updated)
      setStatus({ type: 'success', text: "Ayarlar başarıyla güncellendi." })
      
      // Mesajı 3 saniye sonra kaldır
      setTimeout(() => setStatus({ type: null, text: null }), 3000)
    } catch (err) {
      setStatus({ type: 'error', text: "Bir hata oluştu, lütfen tekrar deneyin." })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10">
      {/* Başlık Bölümü */}
      <div className="flex items-center justify-between mb-8 border-b pb-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <Globe className="w-8 h-8 text-blue-600" />
            Site Ayarları
          </h1>
          <p className="text-gray-500 mt-1">Sitenizin genel görünümünü ve SEO ayarlarını buradan yönetin.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Sol Kolon: Metin Ayarları */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-4 text-gray-800">
                <LayoutGrid className="w-5 h-5 text-gray-400" />
                Genel Bilgiler
              </h2>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Site Başlığı (Title)</label>
                <input
                  value={settings.title || ""}
                  onChange={(e) => setSettings({ ...settings, title: e.target.value })}
                  placeholder="Örn: My Awesome Portfolio"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Alt Başlık (Subtitle)</label>
                <input
                  value={settings.subtitle || ""}
                  onChange={(e) => setSettings({ ...settings, subtitle: e.target.value })}
                  placeholder="Sloganınızı buraya yazın..."
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Meta Açıklaması (SEO)</label>
                <textarea
                  value={settings.meta_description || ""}
                  onChange={(e) => setSettings({ ...settings, meta_description: e.target.value })}
                  placeholder="Arama motorları için kısa bir açıklama..."
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all min-h-[120px] resize-none"
                />
              </div>
            </div>
          </div>

          {/* Sağ Kolon: Görsel Ayarları */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl border shadow-sm h-full">
              <h2 className="text-lg font-semibold mb-6 text-gray-800">Hero Görseli</h2>
              <ImageUpload
                value={settings.hero_image_url ?? null}
                onChange={(url) => setSettings({ ...settings, hero_image_url: url ?? null })}
                label="Ana Görseli Değiştir"
              />
              <p className="text-xs text-gray-400 mt-4 text-center">
                Önerilen boyut: 1920x1080px. <br/> Max dosya boyutu: 2MB.
              </p>
            </div>
          </div>
        </div>

        {/* Alt Panel: Durum ve Kaydet Butonu */}
        <div className="sticky bottom-6 flex items-center justify-between bg-white/80 backdrop-blur-md p-4 rounded-2xl border shadow-lg ring-1 ring-black/5">
          <div className="flex items-center gap-3">
            {status.text && (
              <div className={`flex items-center gap-2 text-sm font-medium animate-in fade-in slide-in-from-left-2 ${
                status.type === 'success' ? 'text-green-600' : 'text-red-600'
              }`}>
                {status.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {status.text}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-2.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-xl active:scale-95 transition-transform"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Kaydediliyor...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Değişiklikleri Kaydet
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}