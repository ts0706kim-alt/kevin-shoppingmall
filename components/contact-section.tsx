import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Content */}
          <div>
            <p className="text-sm tracking-[0.2em] uppercase opacity-70 mb-4">Contact Us</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-8 text-balance">
              함께 이야기를
              <br />
              나눠보세요
            </h2>
            <p className="text-lg opacity-80 leading-relaxed mb-12">
              브랜드 협업, 입점 문의, 또는 궁금한 점이 있으시다면 언제든 연락해 주세요. 빠른 시일 내에 답변
              드리겠습니다.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-wide opacity-60 mb-1">Email</p>
                <p className="text-lg">hello@velure.co.kr</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide opacity-60 mb-1">Phone</p>
                <p className="text-lg">02-1234-5678</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide opacity-60 mb-1">Address</p>
                <p className="text-lg">서울특별시 강남구 압구정로 123</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-card text-card-foreground p-8 lg:p-12">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="text-sm font-medium mb-2 block">
                    이름
                  </label>
                  <Input id="name" placeholder="홍길동" className="rounded-none border-border bg-transparent" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium mb-2 block">
                    이메일
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    className="rounded-none border-border bg-transparent"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="text-sm font-medium mb-2 block">
                  문의 유형
                </label>
                <Input
                  id="subject"
                  placeholder="브랜드 협업, 입점 문의 등"
                  className="rounded-none border-border bg-transparent"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium mb-2 block">
                  메시지
                </label>
                <Textarea
                  id="message"
                  placeholder="문의 내용을 입력해주세요"
                  rows={5}
                  className="rounded-none border-border bg-transparent resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-none">
                문의하기
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
