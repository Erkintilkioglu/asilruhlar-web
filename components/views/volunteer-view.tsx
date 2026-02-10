"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Heart, Users, Send, CheckCircle } from "lucide-react"

const teams = [
  { value: "media", label: "Medya & İçerik Ekibi" },
  { value: "field", label: "Saha Ekibi" },
  { value: "education", label: "Eğitim Ekibi" },
  { value: "research", label: "Araştırma Ekibi" },
  { value: "design", label: "Tasarım Ekibi" },
  { value: "tech", label: "Teknoloji Ekibi" },
]

export function VolunteerView() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    profession: "",
    reason: "",
    team: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto text-center py-20">
            <div className="flex h-20 w-20 mx-auto items-center justify-center rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Başvurunuz Alındı
            </h2>
            <p className="text-muted-foreground mb-8">
              En kısa sürede sizinle iletişime geçeceğiz. Asil Ruhlar ailesine hoş geldiniz!
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline">
              Yeni Başvuru Yap
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-primary/10 mb-6">
            <Heart className="h-8 w-8 text-primary" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Gönüllü Ol
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Bize Katıl
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Değerlerimizi paylaşıyor, topluluk için üretmek istiyorsan aramıza katıl.
            Her el, bu ateşi daha parlak yakar.
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl border border-border p-8 md:p-10 shadow-sm">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-foreground">Gönüllü Başvuru Formu</h2>
                <p className="text-sm text-muted-foreground">Tüm alanları doldurunuz</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Ad Soyad</Label>
                <Input
                  id="name"
                  placeholder="Adınızı ve soyadınızı girin"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              {/* Age & Profession Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Yaş</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Yaşınız"
                    min="16"
                    max="99"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profession">Meslek</Label>
                  <Input
                    id="profession"
                    placeholder="Mesleğiniz"
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Preferred Team */}
              <div className="space-y-2">
                <Label htmlFor="team">Tercih Ettiğiniz Ekip</Label>
                <Select
                  value={formData.team}
                  onValueChange={(value) => setFormData({ ...formData, team: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Bir ekip seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    {teams.map((team) => (
                      <SelectItem key={team.value} value={team.value}>
                        {team.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Reason */}
              <div className="space-y-2">
                <Label htmlFor="reason">Neden katılmak istiyorsunuz?</Label>
                <Textarea
                  id="reason"
                  placeholder="Motivasyonunuzu ve beklentilerinizi paylaşın..."
                  rows={4}
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  required
                />
              </div>

              {/* Submit */}
              <Button type="submit" size="lg" className="w-full">
                <Send className="mr-2 h-4 w-4" />
                Başvuruyu Gönder
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
