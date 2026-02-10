"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Mail, MessageCircle, Send, CheckCircle } from "lucide-react"

const socialLinks = [
  {
    name: "X (Twitter)",
    handle: "@AsilRuhlar",
    href: "#",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    bgColor: "bg-black hover:bg-neutral-800",
    textColor: "text-white",
  },
  {
    name: "Instagram",
    handle: "@asilruhlar",
    href: "#",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    bgColor: "bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 hover:from-purple-700 hover:via-pink-600 hover:to-orange-500",
    textColor: "text-white",
  },
  {
    name: "LinkedIn",
    handle: "Asil Ruhlar",
    href: "#",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    bgColor: "bg-[#0077B5] hover:bg-[#006399]",
    textColor: "text-white",
  },
]

const faqs = [
  {
    question: "Üyelik için ücret var mı?",
    answer: "Hayır, Asil Ruhlar Topluluğu tamamen gönüllülük esasına dayanmaktadır. Hiçbir üyelik ücreti veya aidat talep edilmez. Topluluk, üyelerinin gönüllü katkılarıyla ayakta durur.",
  },
  {
    question: "Resmi bir dernek veya kuruluş mu?",
    answer: "Hayır, Asil Ruhlar Topluluğu resmi bir dernek veya sivil toplum kuruluşu değildir. Ortak değerleri paylaşan bireylerden oluşan, tamamen bağımsız ve gönüllü bir inisiyatiftir.",
  },
  {
    question: "Herhangi bir siyasi parti ile bağlantınız var mı?",
    answer: "Kesinlikle hayır. Topluluk siyasi tarafsızlık ilkesiyle hareket eder. Hiçbir siyasi parti, ideoloji veya grubun sözcülüğünü yapmaz. Cumhuriyet değerlerini parti çıkarlarının üstünde tutar.",
  },
  {
    question: "Nasıl katkıda bulunabilirim?",
    answer: "Gönüllü formumuzu doldurarak bize katılabilirsiniz. İçerik üretimi, sosyal medya yönetimi, saha çalışmaları veya araştırma gibi alanlarda katkıda bulunabilirsiniz.",
  },
]

export function ContactView() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-primary/10 mb-6">
            <MessageCircle className="h-8 w-8 text-primary" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            İletişim
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Bize Ulaşın
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Sorularınız, önerileriniz veya işbirliği teklifleriniz için bize ulaşın.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Social Media Buttons */}
          <div className="mb-12">
            <h2 className="font-serif text-xl font-semibold text-foreground text-center mb-6">
              Sosyal Medyada Bizi Takip Edin
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={`flex items-center justify-center gap-3 p-6 rounded-xl ${social.bgColor} ${social.textColor} transition-all duration-300 transform hover:scale-[1.02] shadow-lg`}
                >
                  {social.icon}
                  <div className="text-left">
                    <p className="font-semibold">{social.name}</p>
                    <p className="text-sm opacity-80">{social.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-foreground">İletişim Formu</h2>
                  <p className="text-sm text-muted-foreground">Mesajınızı iletin</p>
                </div>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-green-100 mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Mesajınız İletildi
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    En kısa sürede size dönüş yapacağız.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" size="sm">
                    Yeni Mesaj Gönder
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Ad Soyad</Label>
                    <Input
                      id="contact-name"
                      placeholder="Adınızı girin"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">E-posta</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="E-posta adresinizi girin"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Mesajınız</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Mesajınızı yazın..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Mesaj Gönder
                  </Button>
                </form>
              )}
            </div>

            {/* FAQ Section */}
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20">
                  <MessageCircle className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-foreground">Sıkça Sorulan Sorular</h2>
                  <p className="text-sm text-muted-foreground">Merak edilenler</p>
                </div>
              </div>

              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
