import { Button } from "@/components/ui/button"
import { Phone, ArrowRight } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance">
            노무 문제, 혼자 고민하지 마세요
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            전문가와의 첫 상담은 무료입니다. 
            지금 바로 연락주시면 최적의 해결책을 함께 찾아드리겠습니다.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" variant="secondary" className="gap-2 text-base">
              무료 상담 신청하기
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Phone className="h-5 w-5" />
              02-1234-5678
            </Button>
          </div>
          
          <p className="text-sm text-primary-foreground/60 pt-2">
            평일 09:00 - 18:00 | 토요일 10:00 - 14:00
          </p>
        </div>
      </div>
    </section>
  )
}
