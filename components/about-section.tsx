export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-4">About Us</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
            시간이 흘러도 변치 않는
            <br />
            아름다움을 추구합니다
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src="/fashion-atelier-with-fabric-rolls-and-sewing-equip.jpg" alt="VELURE 아틀리에" className="w-full h-full object-cover" />
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                2015년 서울에서 시작된 VELURE는 &apos;진정한 우아함&apos;이라는 철학 아래 탄생했습니다. 우리는 패션이
                단순히 옷을 입는 것이 아닌, 자신을 표현하는 언어라고 믿습니다.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                최고급 소재와 장인 정신으로 만들어진 우리의 제품은 일상을 특별하게 만들어줍니다. 트렌드를 따르기보다
                시대를 초월한 클래식한 아름다움을 추구합니다.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-2">10+</p>
                <p className="text-sm text-muted-foreground">Years of Excellence</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-2">50K+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-2">100+</p>
                <p className="text-sm text-muted-foreground">Collections</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
