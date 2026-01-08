import { Sparkles, Heart, Leaf, Shield } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    number: "01",
    title: "품질 우선",
    description:
      "최고급 원단과 정교한 마감으로 오래 입을 수 있는 옷을 만듭니다. 모든 제품은 엄격한 품질 검사를 거칩니다.",
  },
  {
    icon: Heart,
    number: "02",
    title: "고객 중심",
    description: "고객의 니즈를 최우선으로 생각하며, 개인화된 스타일링 서비스와 세심한 고객 케어를 제공합니다.",
  },
  {
    icon: Leaf,
    number: "03",
    title: "지속가능성",
    description: "환경을 생각하는 친환경 소재 사용과 윤리적 생산 방식으로 패션의 미래를 만들어갑니다.",
  },
  {
    icon: Shield,
    number: "04",
    title: "신뢰와 투명성",
    description: "원산지부터 생산 과정까지 모든 정보를 투명하게 공개하여 고객과의 신뢰를 쌓아갑니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-4">Our Values</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-balance">VELURE가 추구하는 가치</h2>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value) => (
            <div
              key={value.number}
              className="group bg-card p-8 lg:p-10 border border-border hover:border-foreground transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-serif text-3xl lg:text-4xl text-muted-foreground/50">{value.number}</span>
                <value.icon className="h-6 w-6 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <h3 className="text-xl lg:text-2xl font-medium mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
