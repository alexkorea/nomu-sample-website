import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const faqs = [
  {
    question: "상담 비용은 어떻게 되나요?",
    answer: "초기 상담은 무료로 진행됩니다. 이후 업무 진행 시 사안의 복잡도와 소요 시간에 따라 합리적인 비용을 안내해 드립니다. 비용은 계약 전 투명하게 공개되며, 추가 비용 발생 시 사전에 협의합니다.",
  },
  {
    question: "상담부터 해결까지 얼마나 걸리나요?",
    answer: "사안에 따라 다르지만, 일반적인 자문은 1-2주, 노동위원회 구제신청은 2-3개월, 소송의 경우 6개월-1년 정도 소요됩니다. 초기 상담 시 예상 일정을 자세히 안내해 드립니다.",
  },
  {
    question: "기업 고객을 위한 월 정기 자문 서비스가 있나요?",
    answer: "네, 기업 규모와 필요에 맞는 다양한 월 정기 자문 패키지를 제공합니다. 전화/이메일 자문, 정기 방문, 취업규칙 검토, 노무감사 등이 포함되며, 맞춤형 패키지도 구성 가능합니다.",
  },
  {
    question: "비밀이 보장되나요?",
    answer: "모든 상담 내용은 철저히 비밀이 보장됩니다. 노무사법에 따른 비밀유지 의무를 준수하며, 고객 동의 없이는 어떤 정보도 제3자에게 공개하지 않습니다.",
  },
  {
    question: "지방에서도 상담받을 수 있나요?",
    answer: "물론입니다. 전화, 화상통화, 이메일을 통한 비대면 상담이 가능하며, 필요시 전국 어디든 방문 상담도 진행합니다. 지역에 관계없이 동일한 품질의 서비스를 제공합니다.",
  },
]

const insights = [
  {
    category: "노동법 개정",
    title: "2026년 최저임금 인상, 기업이 준비해야 할 것들",
    date: "2026.03.15",
  },
  {
    category: "HR 트렌드",
    title: "유연근무제 도입 시 주의해야 할 법적 쟁점",
    date: "2026.03.10",
  },
  {
    category: "판례 분석",
    title: "직장 내 괴롭힘 관련 최신 판례 동향",
    date: "2026.03.05",
  },
]

export function FaqSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* FAQ */}
          <div>
            <div className="space-y-4 mb-8">
              <Badge variant="secondary" className="text-sm">자주 묻는 질문</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                FAQ
              </h2>
              <p className="text-muted-foreground">
                고객님들이 자주 문의하시는 내용을 정리했습니다.
              </p>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          
          {/* Insights */}
          <div>
            <div className="space-y-4 mb-8">
              <Badge variant="secondary" className="text-sm">인사이트</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                최신 노무 소식
              </h2>
              <p className="text-muted-foreground">
                노동법 동향과 실무 정보를 확인하세요.
              </p>
            </div>
            
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <Link 
                  key={index} 
                  href="/blog"
                  className="block group p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all"
                >
                  <Badge variant="outline" className="mb-3 text-xs">
                    {insight.category}
                  </Badge>
                  <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors mb-2">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{insight.date}</p>
                </Link>
              ))}
            </div>
            
            <Link 
              href="/blog" 
              className="inline-flex items-center mt-6 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              모든 글 보기
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
