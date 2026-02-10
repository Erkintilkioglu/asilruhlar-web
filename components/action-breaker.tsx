import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function ActionBreaker() {
  return (
    <section id="katil" className="bg-primary py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl md:text-2xl lg:text-3xl font-bold text-primary-foreground">
              Sadece okumak yetmez, harekete geç.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="min-w-[180px] group"
          >
            <Link href="#iletisim">
              Bize Katıl
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
