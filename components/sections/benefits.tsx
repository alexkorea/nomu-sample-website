import { Award, Clock, Shield, Users, Zap, HeartHandshake } from "lucide-react"

const benefits = [
  {
    icon: Award,
    title: "20년+ 전문 경력",
    description: "다양한 산업 분야에서 축적된 풍부한 경험과 노하우를 보유하고 있습니다.",
  },
  {
    icon: Clock,
    title: "신속한 대응",
    description: "긴급 상황 발생 시 24시간 내 초기 대응을 보장합니다.",
  },
  {
    icon: Shield,
    title: "완벽한 비밀보장",
    description: "고객 정보는 철저히 보호되며, 어떤 경우에도 외부로 유출되지 않습니다.",
  },
  {
    icon: Users,
    title: "전담 팀 배정",
    description: "고객별 전담 노무사 팀을 배정하여 일관된 서비스를 제공합니다.",
  },
  {
    icon: Zap,
    title: "맞춤형 솔루션",
    description: "기업 규모와 업종 특성에 맞는 최적화된 솔루션을 제시합니다.",
  },
  {
    icon: HeartHandshake,
    title: "사후 관리",
    description: "서비스 종료 후에도 지속적인 모니터링과 후속 지원을 제공합니다.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              왜 정진 노무법인을 선택해야 할까요?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              단순한 법률 자문을 넘어, 고객의 성공을 함께 고민하는 파트너가 되겠습니다. 
              정진 노무법인만의 차별화된 강점을 경험해보세요.
            </p>
            
            <div className="pt-4">
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">5,000+</p>
                  <p className="text-sm text-muted-foreground mt-1">누적 상담 건수</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">98%</p>
                  <p className="text-sm text-muted-foreground mt-1">고객 만족도</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">15+</p>
                  <p className="text-sm text-muted-foreground mt-1">전문 노무사</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
