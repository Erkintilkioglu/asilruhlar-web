import { 
  Flag, 
  Microscope, 
  Scale, 
  Users, 
  Shield, 
  Heart, 
  Eye, 
  BookOpen, 
  HandHeart,
  Globe,
  LucideIcon
} from "lucide-react"

interface Principle {
  title?: string
  description?: string
}

interface PrinciplesSectionProps {
  principles?: Principle[]
}

// Fallback ilkeler (ikonlar için)
const fallbackPrinciples: Array<{ icon: LucideIcon; title: string; description: string }> = [
  { icon: Flag, title: "Atatürk İlkelerine Bağlılık", description: "Cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılık ilkelerine sarsılmaz bağlılık." },
  { icon: Microscope, title: "Bilimsel Yaklaşım", description: "Her konuda akıl ve bilimi rehber edinmek, batıl inançlardan ve dogmalardan uzak durmak." },
  { icon: Scale, title: "Siyasi Tarafsızlık", description: "Hiçbir siyasi parti veya ideolojinin sözcüsü olmamak, parti çıkarlarının üstünde kalmak." },
  { icon: Users, title: "Kapsayıcılık", description: "Din, dil, ırk, cinsiyet ayrımı gözetmeksizin tüm yurttaşları kucaklamak." },
  { icon: Shield, title: "Etik Duruş", description: "Dürüstlük, şeffaflık ve hesap verebilirlik ilkeleriyle hareket etmek." },
  { icon: Heart, title: "Gönüllülük Esası", description: "Maddi beklenti olmaksızın, tamamen gönüllülük temelinde çalışmak." },
  { icon: Eye, title: "Şeffaflık", description: "Tüm faaliyetlerde açık ve şeffaf olmak, topluluk üyelerini bilgilendirmek." },
  { icon: BookOpen, title: "Sürekli Öğrenme", description: "Kendini geliştirmeyi, okumayı ve araştırmayı yaşam biçimi haline getirmek." },
  { icon: HandHeart, title: "Toplumsal Sorumluluk", description: "Topluma faydalı projeler üretmek, dayanışma ve yardımlaşmayı ön planda tutmak." },
  { icon: Globe, title: "Evrensel Değerler", description: "İnsan hakları, demokrasi ve hukukun üstünlüğü gibi evrensel değerlere bağlılık." },
]

export function PrinciplesSection({ principles: propsPrinciples }: PrinciplesSectionProps) {
  // Props'tan gelen ilkeler veya fallback
  const sanityPrinciples = propsPrinciples || []
  const principles = sanityPrinciples.length > 0 
    ? sanityPrinciples.map((principle, index) => ({
        id: index + 1,
        icon: fallbackPrinciples[index]?.icon || Flag,
        title: principle.title || fallbackPrinciples[index]?.title || `İlke ${index + 1}`,
        description: principle.description || fallbackPrinciples[index]?.description || '',
      }))
    : fallbackPrinciples.map((principle, index) => ({
        id: index + 1,
        ...principle,
      }))

  return (
    <section id="ilkeler" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Temel İlkeler
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            İlke ve Değerlerimiz
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Topluluğumuzun temelini oluşturan ve her üyemizin benimsediği {principles.length} temel ilke.
          </p>
        </div>

        {/* Principles Grid - Dinamik döngü */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {principles.map((principle) => (
            <div
              key={principle.id}
              className="group relative bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Article Number */}
              <div className="absolute top-4 right-4 font-serif text-4xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                {principle.id}
              </div>

              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <principle.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2 pr-8">
                {principle.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
