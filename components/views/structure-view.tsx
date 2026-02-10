"use client"

import { Settings, Users, MessageCircle, Briefcase, PenTool, MapPin, BookOpen, Code, Palette } from "lucide-react"

const pillars = [
  {
    icon: Settings,
    title: "Koordinasyon Ekibi",
    description: "Topluluğun genel işleyişini yöneten, stratejik kararlar alan ve gönüllü grupları koordine eden çekirdek kadro.",
    color: "bg-primary text-primary-foreground",
  },
  {
    icon: Users,
    title: "Gönüllü Grupları",
    description: "İçerik üretimi, sosyal medya yönetimi, saha çalışmaları ve araştırma gibi alanlarda aktif çalışan gönüllü ekipler.",
    color: "bg-accent/80 text-accent-foreground",
  },
  {
    icon: MessageCircle,
    title: "Danışma Kurulu",
    description: "Düzenli aralıklarla gerçekleştirilen, tüm üyelerin katılabildiği istişare toplantıları ve fikir alışverişi platformu.",
    color: "bg-secondary text-secondary-foreground",
  },
]

const volunteerTeams = [
  { icon: PenTool, name: "Medya & İçerik", description: "Yazı, video ve görsel içerik üretimi" },
  { icon: MapPin, name: "Saha Ekibi", description: "Etkinlik ve toplantı organizasyonu" },
  { icon: BookOpen, name: "Eğitim Ekibi", description: "Seminer ve atölye çalışmaları" },
  { icon: Briefcase, name: "Araştırma Ekibi", description: "Akademik ve tarihsel araştırmalar" },
  { icon: Code, name: "Teknoloji Ekibi", description: "Dijital altyapı ve geliştirme" },
  { icon: Palette, name: "Tasarım Ekibi", description: "Görsel kimlik ve grafik tasarım" },
]

export function StructureView() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Organizasyon
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Yapılanma
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Yatay hiyerarşi ve şeffaflık ilkesiyle çalışan organizasyon yapımız.
          </p>
        </div>

        {/* Main Organizational Chart */}
        <div className="max-w-5xl mx-auto mb-20">
          {/* Top - Logo/Name */}
          <div className="text-center mb-8">
            <div className="inline-flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary mb-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8 text-primary-foreground"
                >
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                </svg>
              </div>
              <h2 className="font-serif text-xl font-bold text-foreground">Asil Ruhlar Topluluğu</h2>
            </div>
          </div>

          {/* Connecting Line */}
          <div className="flex justify-center mb-8">
            <div className="w-px h-12 bg-border" />
          </div>

          {/* Three Pillars */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
            {/* Horizontal connecting line (desktop only) */}
            <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-px bg-border" />
            
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="relative">
                {/* Vertical connector to horizontal line */}
                <div className="hidden md:block absolute left-1/2 -top-8 w-px h-8 bg-border" />
                
                <div className="h-full bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 text-center">
                  {/* Icon */}
                  <div className={`inline-flex h-16 w-16 items-center justify-center rounded-full ${pillar.color} mb-6`}>
                    <pillar.icon className="h-8 w-8" />
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Volunteer Teams Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold uppercase tracking-wider mb-4">
              Ekipler
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Gönüllü Grupları
            </h2>
            <p className="max-w-xl mx-auto text-muted-foreground">
              Her biri kendi alanında uzmanlaşmış, topluluk hedeflerine katkı sağlayan ekiplerimiz.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {volunteerTeams.map((team) => (
              <div
                key={team.name}
                className="group flex items-start gap-4 bg-card rounded-xl p-5 border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <team.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{team.name}</h4>
                  <p className="text-sm text-muted-foreground">{team.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Unity Statement */}
        <div className="max-w-3xl mx-auto mt-16">
          <div className="bg-primary/5 rounded-2xl p-8 text-center border border-primary/10">
            <p className="font-serif text-lg md:text-xl text-foreground italic">
              "Birlikte daha güçlüyüz. Her birimiz farklı yeteneklerle, 
              ortak değerler etrafında buluşuyoruz."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
