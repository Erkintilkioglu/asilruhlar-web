"use client"

import Image from "next/image"

export function AboutHero() {
  const title = "Biz Kimiz?"
  const description = "Atatürk ilke ve inkılaplarını yaşatmak, akıl ve bilimin ışığında Türk milletinin değerlerini korumak için kurulmuş gönüllü bir birlikteliktir."

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image (if available from Sanity) */}
      {imageUrl && (
        <div className="absolute inset-0">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      )}
      
      {/* Subtle paper texture background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container mx-auto px-4 py-24 text-center">
        {/* Title */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
          {title}
        </h1>

        {/* Quote */}
        <p className="font-serif text-xl md:text-2xl text-primary italic mb-8">
          {'"Evvelce gidenlerin asil ruhları şad olsun."'}
        </p>

        {/* Mission Statement */}
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Decorative line */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-primary/30" />
          <div className="h-2 w-2 rounded-full bg-primary" />
          <div className="h-px w-16 bg-primary/30" />
        </div>
      </div>
    </section>
  )
}
