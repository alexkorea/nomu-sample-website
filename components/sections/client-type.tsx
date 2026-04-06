import { Button } from "@/components/ui/button"
import { Building2, User, ArrowRight, CheckCircle2 } from "lucide-react"

const forCompanies = [
  "노사관계 안정화 전략 수립",
  "인사제도 및 취업규칙 정비",
  "노동분쟁 예방 및 대응",
  "정기 노무감사 및 컨설팅",
  "단체교섭 및 노조 대응",
]

const forEmployees = [
  "부당해고 구제 신청 대리",
  "임금체불 해결 지원",
  "직장 내 괴롭힘 상담",
  "산업재해 보상 청구",
  "권리구제 절차 안내",
]

export function ClientTypeSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            누구를 위한 서비스인가요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            기업과 근로자 모두에게 전문적인 노무 서비스를 제공합니다.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* For Companies */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform" />
            <div className="relative bg-card rounded-2xl p-8 lg:p-10 border border-border shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Building2 className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-card-foreground">기업 고객</h3>
                  <p className="text-muted-foreground">For Companies</p>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                체계적인 노무관리로 안정적인 사업 운영을 지원합니다. 
                노동법 준수와 노사관계 안정화를 위한 맞춤형 솔루션을 제공합니다.
              </p>
              
              <ul className="space-y-3 mb-8">
                {forCompanies.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-card-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button className="w-full gap-2">
                기업 상담 신청
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {/* For Employees */}
          <div className="relative group">
            <div className="absolute inset-0 bg-secondary/30 rounded-3xl transform -rotate-1 group-hover:-rotate-2 transition-transform" />
            <div className="relative bg-card rounded-2xl p-8 lg:p-10 border border-border shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <User className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-card-foreground">근로자 고객</h3>
                  <p className="text-muted-foreground">For Employees</p>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                근로자의 권익 보호를 위해 함께합니다. 
                부당한 대우에 맞서 정당한 권리를 찾을 수 있도록 전문적으로 지원합니다.
              </p>
              
              <ul className="space-y-3 mb-8">
                {forEmployees.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-card-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button variant="secondary" className="w-full gap-2">
                근로자 상담 신청
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
