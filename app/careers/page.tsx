import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Briefcase, Users, Target, Award } from "lucide-react"

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 lg:pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-16 lg:py-24">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>홈으로 돌아가기</span>
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="h-8 w-8 text-foreground" />
              <h1 className="text-4xl lg:text-5xl font-serif tracking-tight">채용정보</h1>
            </div>
            <p className="text-lg text-muted-foreground mb-12">
              VELURE와 함께 성장할 인재를 찾고 있습니다.
            </p>

            {/* Job Positions */}
            <div className="space-y-8">
              {/* MD (Merchandiser) Position */}
              <div className="border border-border rounded-lg p-8 hover:border-foreground/20 transition-colors">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-2">MD (Merchandiser)</h2>
                    <p className="text-muted-foreground">상품 기획 및 매출 관리</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>정규직</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* 주요 업무 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      주요 업무
                    </h3>
                    <ul className="space-y-2 text-muted-foreground ml-7">
                      <li className="list-disc">상품 기획 및 개발 (의류, 액세서리 등)</li>
                      <li className="list-disc">매출 분석 및 재고 관리</li>
                      <li className="list-disc">브랜드 파트너십 관리</li>
                      <li className="list-disc">트렌드 분석 및 시장 조사</li>
                      <li className="list-disc">상품 카탈로그 및 마케팅 자료 제작 지원</li>
                    </ul>
                  </div>

                  {/* 자격요건 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      자격요건
                    </h3>
                    <div className="bg-muted/50 rounded-lg p-6">
                      <div className="prose prose-sm max-w-none dark:prose-invert">
                        <h4 className="text-base font-semibold mb-3">필수 요건</h4>
                        <ul className="space-y-2 text-muted-foreground mb-4">
                          <li className="list-disc">패션/의류 관련 업무 경력 3년 이상</li>
                          <li className="list-disc">상품 기획 및 MD 업무 경험</li>
                          <li className="list-disc">Excel, PowerPoint 활용 능력</li>
                          <li className="list-disc">트렌드에 대한 높은 관심과 감각</li>
                        </ul>
                        
                        <h4 className="text-base font-semibold mb-3">우대 사항</h4>
                        <ul className="space-y-2 text-muted-foreground">
                          <li className="list-disc">온라인 쇼핑몰 MD 경험</li>
                          <li className="list-disc">해외 브랜드 협업 경험</li>
                          <li className="list-disc">데이터 분석 도구 활용 능력 (SQL, Python 등)</li>
                          <li className="list-disc">영어 의사소통 능력</li>
                          <li className="list-disc">포트폴리오 제출 가능자</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* 근무 조건 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">근무 조건</h3>
                    <ul className="space-y-2 text-muted-foreground ml-7">
                      <li className="list-disc">근무지: 서울시 강남구</li>
                      <li className="list-disc">근무형태: 정규직 (수습 3개월)</li>
                      <li className="list-disc">급여: 면접 후 협의</li>
                      <li className="list-disc">근무시간: 주 5일 (09:00 - 18:00)</li>
                    </ul>
                  </div>

                  {/* 지원 방법 */}
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-4">
                      지원서는 이메일로 접수해주세요.
                    </p>
                    <Button className="rounded-none">
                      지원하기
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-12 p-6 bg-muted/30 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">문의사항</h3>
              <p className="text-sm text-muted-foreground">
                채용 관련 문의사항이 있으시면 언제든지 연락주세요.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                이메일: careers@velure.com
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}

