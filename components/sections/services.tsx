import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gavel, Users, Coins, FileText, Building2, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Gavel,
    title: "노동분쟁 해결",
    description: "부당해고, 임금체불, 직장 내 괴롭힘 등 각종 노동분쟁에 대한 전문적인 법률 자문과 대리 서비스를 제공합니다.",
    tags: ["부당해고", "임금체불", "직장내 괴롭힘"],
    featured: true,
  },
  {
    icon: Users,
    title: "인사관리 컨설팅",
    description: "채용부터 퇴직까지 인사 전반에 걸친 체계적인 관리 시스템 구축을 지원합니다.",
    tags: ["채용절차", "인사평가", "퇴직관리"],
    featured: false,
  },
  {
    icon: Coins,
    title: "임금체계 설계",
    description: "공정하고 투명한 임금체계 수립으로 노사 간 신뢰를 구축하고 기업 경쟁력을 높입니다.",
    tags: ["임금설계", "성과급", "수당체계"],
    featured: false,
  },
  {
    icon: FileText,
    title: "취업규칙 자문",
    description: "법적 요건을 충족하면서도 기업 특성에 맞는 취업규칙 및 사규 제정을 도와드립니다.",
    tags: ["취업규칙", "사규제정", "규정검토"],
    featured: false,
  },
  {
    icon: Building2,
    title: "기업자문 서비스",
    description: "중소기업부터 대기업까지, 기업 규모와 업종에 맞는 맞춤형 노무관리 자문을 제공합니다.",
    tags: ["상시자문", "노무감사", "리스크관리"],
    featured: true,
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="text-sm">서비스 안내</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            전문 분야별 맞춤 서비스
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            노동법 전반에 걸친 종합 솔루션으로 기업과 근로자 모두에게 최적의 결과를 이끌어냅니다.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`group relative overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 ${
                service.featured ? "border-primary/50 bg-card" : "bg-card"
              }`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary text-primary-foreground">인기</Badge>
                </div>
              )}
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Link 
                  href="#" 
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  자세히 보기
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
