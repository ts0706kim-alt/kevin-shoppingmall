import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/elegant-fashion-model-in-minimalist-studio-with-so.jpg" alt="Hero background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-primary-foreground">
        <p className="text-sm tracking-[0.3em] uppercase mb-6 opacity-80">Since 2015</p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight mb-8 text-balance">
          당신만의 스타일을
          <br />
          완성하다
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-90 leading-relaxed">
          VELURE는 시대를 초월한 우아함과 현대적인 감각을 결합하여 당신만의 특별한 스타일을 만들어갑니다.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" className="rounded-none px-8 py-6 text-base">
            브랜드 스토리 보기
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-none px-8 py-6 text-base border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
          >
            컬렉션 둘러보기
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-px h-16 bg-primary-foreground/50 animate-pulse" />
      </div>
    </section>
  )
}
