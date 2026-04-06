import { Badge } from "@/components/ui/badge"
import { Phone, FileSearch, Lightbulb, Handshake } from "lucide-react"

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "초기 상담",
    description: "전화, 이메일, 방문 상담을 통해 고객님의 상황을 정확히 파악합니다.",
  },
  {
    icon: FileSearch,
    step: "02",
    title: "사안 분석",
    description: "관련 자료를 검토하고 법적 쟁점을 분석하여 최적의 전략을 수립합니다.",
  },
  {
    icon: Lightbulb,
    step: "03",
    title: "솔루션 제안",
    description: "분석 결과를 바탕으로 맞춤형 해결책과 예상 결과를 제시합니다.",
  },
  {
    icon: Handshake,
    step: "04",
    title: "실행 및 지원",
    description: "합의된 방향으로 업무를 진행하며, 완료 시까지 지속적으로 지원합니다.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="text-sm">상담 프로세스</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            체계적인 4단계 상담 절차
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            정확한 진단과 체계적인 접근으로 최적의 결과를 이끌어냅니다.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-24 left-0 right-0 h-0.5 bg-border hidden lg:block" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="flex flex-col items-center">
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg mb-6">
                    <step.icon className="h-8 w-8" />
                    <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
