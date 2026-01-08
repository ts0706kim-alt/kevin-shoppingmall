const team = [
  {
    name: "김민지",
    role: "CEO & Founder",
    image: "/professional-korean-woman-portrait-fashion-executi.jpg",
  },
  {
    name: "이준혁",
    role: "Creative Director",
    image: "/professional-korean-man-portrait-creative-director.jpg",
  },
  {
    name: "박서연",
    role: "Head of Design",
    image: "/professional-korean-woman-portrait-fashion-designe.jpg",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-4">Our Team</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 text-balance">열정으로 만들어가는 팀</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            패션에 대한 깊은 이해와 열정을 가진 전문가들이 VELURE의 모든 컬렉션을 만들어갑니다.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="text-xl font-medium mb-1">{member.name}</h3>
              <p className="text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
