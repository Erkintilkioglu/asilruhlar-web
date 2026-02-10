import { Settings, Users, MessageCircle, ArrowRight } from "lucide-react"

const pillars = [
  {
    icon: Settings,
    title: "Koordinasyon Ekibi",
    description: "Topluluğun genel işleyişini yöneten, stratejik kararlar alan ve gönüllü grupları koordine eden çekirdek kadro.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    title: "Gönüllü Grupları",
    description: "İçerik üretimi, sosyal medya yönetimi, saha çalışmaları ve araştırma gibi alanlarda aktif çalışan gönüllü ekipler.",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: MessageCircle,
    title: "Danışma Buluşmaları",
    description: "Düzenli aralıklarla gerçekleştirilen, tüm üyelerin katılabildiği istişare toplantıları ve fikir alışverişi platformu.",
    color: "bg-primary/10 text-primary",
  },
]

export function StructureSection() {
  return (
    <section id="yapilanma" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Organizasyon
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Yapılanma
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Yatay hiyerarşi ve şeffaflık ilkesiyle çalışan organizasyon yapımız.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="relative">
              {/* Connector Arrow (hidden on last item and mobile) */}
              {index < pillars.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 lg:-right-5 -translate-y-1/2 z-10">
                  <ArrowRight className="h-6 w-6 text-border" />
                </div>
              )}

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

        {/* Connection Line */}
        <div className="hidden md:block mt-8 relative">
          <div className="absolute left-1/6 right-1/6 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
      </div>
    </section>
  )
}
