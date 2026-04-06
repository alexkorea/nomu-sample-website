import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Target, 
  Heart, 
  Lightbulb, 
  Users, 
  Mail, 
  Phone,
  ArrowRight,
  Briefcase,
  Award,
  GraduationCap,
  CheckCircle2
} from "lucide-react"

export const metadata: Metadata = {
  title: "소개 | 정진 노무법인",
  description: "정진 노무법인은 기업과 근로자 모두를 위한 전문 노무 컨설팅 서비스를 제공합니다.",
}

const values = [
  {
    icon: Target,
    title: "전문성",
    description: "노동법 전문가로서 깊이 있는 지식과 실무 경험을 바탕으로 최적의 솔루션을 제공합니다.",
  },
  {
    icon: Heart,
    title: "진정성",
    description: "고객의 입장에서 진심으로 고민하며, 정직하고 투명한 서비스를 약속합니다.",
  },
  {
    icon: Lightbulb,
    title: "창의성",
    description: "관행에 얽매이지 않고, 각 사안에 맞는 창의적인 해결책을 모색합니다.",
  },
  {
    icon: Users,
    title: "신뢰성",
    description: "고객과의 약속을 지키고, 장기적인 파트너십을 통해 함께 성장합니다.",
  },
]

const practiceAreas = [
  "노동분쟁 해결 및 예방",
  "인사제도 설계 및 컨설팅",
  "임금체계 수립 및 개편",
  "취업규칙 및 사규 자문",
  "단체교섭 및 노사관계",
  "산업안전보건 컨설팅",
  "기업 인수합병 노무실사",
  "외국인 근로자 관련 자문",
]

const team = [
  {
    name: "김정진",
    role: "대표 노무사",
    specialty: "노동분쟁, 기업자문",
    career: "前 노동부 근로감독관 / 공인노무사 20년 경력",
  },
  {
    name: "이수현",
    role: "수석 노무사",
    specialty: "인사컨설팅, 임금설계",
    career: "삼성전자 인사팀 출신 / 공인노무사 15년 경력",
  },
  {
    name: "박민준",
    role: "책임 노무사",
    specialty: "노사관계, 단체교섭",
    career: "현대자동차 노사협력팀 출신 / 공인노무사 12년 경력",
  },
  {
    name: "최유진",
    role: "선임 노무사",
    specialty: "근로자 권익, 산재",
    career: "대한법률구조공단 출신 / 공인노무사 10년 경력",
  },
]

const workProcess = [
  {
    step: "1",
    title: "고객 중심",
    description: "모든 의사결정의 중심에 고객을 둡니다. 고객의 성공이 곧 우리의 성공입니다.",
  },
  {
    step: "2",
    title: "팀 협업",
    description: "복잡한 사안은 다양한 전문가가 협업하여 다각도로 검토합니다.",
  },
  {
    step: "3",
    title: "지속적 소통",
    description: "업무 진행 상황을 실시간으로 공유하며 고객과 긴밀히 소통합니다.",
  },
  {
    step: "4",
    title: "결과 중심",
    description: "과정도 중요하지만, 궁극적으로 최상의 결과를 도출하는 데 집중합니다.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">회사 소개</Badge>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6 text-balance">
                노동법의 복잡함 속에서{" "}
                <span className="text-primary">명쾌한 해답</span>을 찾습니다
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                2006년 설립 이래, 정진 노무법인은 기업과 근로자 모두에게 신뢰받는 
                노무 전문가 집단으로 성장해왔습니다. 법률 지식과 실무 경험을 바탕으로 
                고객의 다양한 노동 문제에 최적의 해결책을 제시합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                우리의 철학
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                정진 노무법인이 지켜나가는 핵심 가치입니다.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practice Areas Section */}
        <section className="py-20 lg:py-28 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <Badge variant="secondary">전문 분야</Badge>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  주요 업무 영역
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  노동법 전 분야에 걸쳐 전문적인 서비스를 제공합니다. 
                  각 분야별 전문 노무사가 깊이 있는 자문을 드립니다.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-3 pt-4">
                  {practiceAreas.map((area, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-foreground">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/30 p-8 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Briefcase className="h-12 w-12" />
                    </div>
                    <p className="text-2xl font-bold text-foreground">전문 분야</p>
                    <p className="text-muted-foreground">8개 핵심 영역</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <Badge variant="secondary">전문가 팀</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                믿을 수 있는 전문가들
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                다양한 경력과 전문성을 갖춘 노무사들이 최상의 서비스를 제공합니다.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <span className="text-2xl font-bold">{member.name.charAt(0)}</span>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="space-y-2">
                      <div>
                        <h3 className="font-semibold text-lg text-card-foreground">{member.name}</h3>
                        <p className="text-sm text-primary font-medium">{member.role}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">{member.specialty}</Badge>
                      <p className="text-sm text-muted-foreground pt-1">{member.career}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Work Process Section */}
        <section className="py-20 lg:py-28 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <Badge variant="secondary">업무 방식</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                이렇게 일합니다
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                정진 노무법인의 업무 원칙입니다.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {workProcess.map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
                  함께 문제를 해결해 드리겠습니다
                </h2>
                <p className="text-lg text-primary-foreground/80 leading-relaxed">
                  노동 문제로 고민하고 계신가요? 
                  전문가와의 첫 상담은 무료입니다. 
                  지금 바로 연락주세요.
                </p>
                
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/60">전화 상담</p>
                      <p className="font-semibold text-lg">02-1234-5678</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/60">이메일 문의</p>
                      <p className="font-semibold text-lg">contact@jeongjin-labor.kr</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-primary-foreground/10 rounded-2xl p-8 lg:p-10">
                <h3 className="text-xl font-semibold mb-6">빠른 상담 신청</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">이름</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                      placeholder="성함을 입력해주세요"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">연락처</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                      placeholder="010-0000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">상담 유형</label>
                    <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary-foreground/30">
                      <option value="">선택해주세요</option>
                      <option value="company">기업 상담</option>
                      <option value="employee">근로자 상담</option>
                    </select>
                  </div>
                  <Button type="submit" variant="secondary" size="lg" className="w-full gap-2 mt-2">
                    상담 신청하기
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
