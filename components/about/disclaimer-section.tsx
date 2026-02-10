import { Info } from "lucide-react"

export function DisclaimerSection() {
  return (
    <section className="py-12 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex items-start gap-4 max-w-4xl mx-auto">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
            <Info className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Hukuki Durum</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Asil Ruhlar Topluluğu, tüzel kişiliği olmayan gönüllü bir platformdur. 
              Resmi dernek veya vakıf statüsünde değildir. Topluluk, tamamen gönüllülük 
              esasına dayalı olarak faaliyet göstermekte olup, herhangi bir maddi çıkar 
              veya siyasi amaç gütmemektedir.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
