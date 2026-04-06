import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const footerNavigation = {
  services: [
    { name: "노동분쟁 해결", href: "#" },
    { name: "인사관리 컨설팅", href: "#" },
    { name: "임금체계 설계", href: "#" },
    { name: "취업규칙 자문", href: "#" },
    { name: "기업자문 서비스", href: "#" },
  ],
  company: [
    { name: "회사 소개", href: "/about" },
    { name: "블로그", href: "/blog" },
    { name: "채용 정보", href: "#" },
  ],
  legal: [
    { name: "개인정보처리방침", href: "#" },
    { name: "이용약관", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                정진
              </div>
              <span className="text-lg font-semibold">노무법인</span>
            </div>
            <p className="text-sm leading-6 text-background/70">
              기업과 근로자 모두를 위한 전문 노무 컨설팅 서비스를 제공합니다.
              노동법 전반에 걸친 종합 솔루션으로 최적의 결과를 이끌어냅니다.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-background/70">
                <Phone className="h-4 w-4 shrink-0" />
                <span>02-1234-5678</span>
              </div>
              <div className="flex items-center gap-3 text-background/70">
                <Mail className="h-4 w-4 shrink-0" />
                <span>contact@jeongjin-labor.kr</span>
              </div>
              <div className="flex items-start gap-3 text-background/70">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>서울특별시 강남구 테헤란로 123, 정진빌딩 5층</span>
              </div>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold">서비스</h3>
                <ul role="list" className="mt-4 space-y-3">
                  {footerNavigation.services.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-background/70 hover:text-background transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold">회사</h3>
                <ul role="list" className="mt-4 space-y-3">
                  {footerNavigation.company.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-background/70 hover:text-background transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold">법적 고지</h3>
                <ul role="list" className="mt-4 space-y-3">
                  {footerNavigation.legal.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-background/70 hover:text-background transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold">상담 시간</h3>
                <div className="mt-4 space-y-2 text-sm text-background/70">
                  <p>평일 09:00 - 18:00</p>
                  <p>토요일 10:00 - 14:00</p>
                  <p>일요일/공휴일 휴무</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-background/10 pt-8">
          <p className="text-xs text-background/50">
            &copy; 2026 정진노무법인. All rights reserved. 사업자등록번호: 123-45-67890
          </p>
        </div>
      </div>
    </footer>
  )
}
