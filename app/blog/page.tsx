import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, ArrowRight, Calendar, User, Clock, TrendingUp } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "블로그 | 정진 노무법인",
  description: "노동법 동향, 인사관리 팁, 실무 정보를 제공하는 정진 노무법인 블로그입니다.",
}

const categories = [
  { name: "전체", count: 48, active: true },
  { name: "노동법 개정", count: 12, active: false },
  { name: "인사관리", count: 15, active: false },
  { name: "임금/급여", count: 8, active: false },
  { name: "노동분쟁", count: 7, active: false },
  { name: "판례 분석", count: 6, active: false },
]

const featuredPost = {
  title: "2026년 노동법 주요 개정 사항 총정리",
  description: "올해 시행되는 노동관계법령의 주요 개정 내용을 정리했습니다. 최저임금 인상, 육아휴직 확대, 중대재해처벌법 개정 등 기업과 근로자 모두가 알아야 할 핵심 변화를 살펴봅니다.",
  category: "노동법 개정",
  author: "김정진 대표노무사",
  date: "2026.03.20",
  readTime: "10분",
  featured: true,
}

const recentPosts = [
  {
    title: "유연근무제 도입 시 꼭 확인해야 할 법적 쟁점 5가지",
    description: "재택근무, 시차출퇴근제 등 유연근무제를 도입할 때 노동법상 주의해야 할 핵심 포인트를 정리했습니다.",
    category: "인사관리",
    author: "이수현 노무사",
    date: "2026.03.18",
    readTime: "7분",
  },
  {
    title: "퇴직금 중간정산, 언제 가능하고 어떻게 해야 할까?",
    description: "퇴직금 중간정산의 요건과 절차, 그리고 실무에서 자주 발생하는 문제점과 해결책을 알아봅니다.",
    category: "임금/급여",
    author: "박민준 노무사",
    date: "2026.03.15",
    readTime: "6분",
  },
  {
    title: "직장 내 괴롭힘 판단 기준, 최신 판례로 알아보기",
    description: "직장 내 괴롭힘의 정의와 판단 기준을 최신 판례를 통해 분석합니다. 예방과 대응 방법도 함께 안내합니다.",
    category: "노동분쟁",
    author: "최유진 노무사",
    date: "2026.03.12",
    readTime: "8분",
  },
  {
    title: "연차휴가 사용촉진제도, 제대로 운영하고 계신가요?",
    description: "연차휴가 사용촉진제도의 올바른 운영 방법과 미사용 연차에 대한 법적 처리 방안을 설명합니다.",
    category: "인사관리",
    author: "이수현 노무사",
    date: "2026.03.10",
    readTime: "5분",
  },
  {
    title: "포괄임금제, 유효한 경우와 무효가 되는 경우",
    description: "포괄임금제의 유효 요건과 최근 판례 동향을 살펴보고, 기업이 주의해야 할 사항을 안내합니다.",
    category: "임금/급여",
    author: "김정진 노무사",
    date: "2026.03.08",
    readTime: "9분",
  },
  {
    title: "중대재해처벌법 1년, 기업이 놓치기 쉬운 의무사항",
    description: "중대재해처벌법 시행 1년을 맞아 기업들이 자주 누락하는 안전보건 의무사항을 점검합니다.",
    category: "노동법 개정",
    author: "박민준 노무사",
    date: "2026.03.05",
    readTime: "7분",
  },
]

const popularPosts = [
  {
    title: "2026년 최저임금 인상, 기업이 준비해야 할 것들",
    views: "3,240",
  },
  {
    title: "부당해고 구제신청, 절차와 기간 총정리",
    views: "2,890",
  },
  {
    title: "근로계약서 필수 기재사항 체크리스트",
    views: "2,456",
  },
  {
    title: "통상임금 판단 기준과 포함 항목 정리",
    views: "2,120",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 lg:py-20 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center space-y-4 mb-10">
              <Badge variant="secondary" className="text-sm">노무 인사이트</Badge>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                블로그
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                노동법 동향, 인사관리 팁, 실무 정보를 전문가의 시선으로 전달합니다.
              </p>
            </div>
            
            {/* Search Bar */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  type="search"
                  placeholder="검색어를 입력하세요"
                  className="pl-12 pr-4 py-6 text-base bg-background"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={category.active ? "default" : "outline"}
                  size="sm"
                  className="gap-1.5"
                >
                  {category.name}
                  <span className={`text-xs ${category.active ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    ({category.count})
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 lg:py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Column */}
              <div className="lg:col-span-2 space-y-12">
                {/* Featured Post */}
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    주요 콘텐츠
                  </h2>
                  <Link href="#" className="group block">
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-[2/1] bg-gradient-to-br from-primary/20 to-secondary/30 flex items-center justify-center">
                        <div className="text-center p-8">
                          <Badge className="mb-4 bg-primary text-primary-foreground">
                            {featuredPost.category}
                          </Badge>
                          <h3 className="text-2xl lg:text-3xl font-bold text-foreground group-hover:text-primary transition-colors text-balance">
                            {featuredPost.title}
                          </h3>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {featuredPost.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <User className="h-4 w-4" />
                            {featuredPost.author}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {featuredPost.date}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            {featuredPost.readTime} 읽기
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>

                {/* Recent Posts */}
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-6">최신 글</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {recentPosts.map((post, index) => (
                      <Link key={index} href="#" className="group">
                        <Card className="h-full hover:shadow-md hover:border-primary/50 transition-all">
                          <CardHeader className="pb-3">
                            <Badge variant="outline" className="w-fit mb-2 text-xs">
                              {post.category}
                            </Badge>
                            <CardTitle className="text-lg leading-snug group-hover:text-primary transition-colors">
                              {post.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <CardDescription className="leading-relaxed mb-4">
                              {post.description}
                            </CardDescription>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span>{post.author}</span>
                              <span>|</span>
                              <span>{post.date}</span>
                              <span>|</span>
                              <span>{post.readTime}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                  
                  {/* Load More */}
                  <div className="mt-10 text-center">
                    <Button variant="outline" size="lg" className="gap-2">
                      더 많은 글 보기
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-1 space-y-8">
                {/* Popular Posts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      인기 글
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {popularPosts.map((post, index) => (
                      <Link 
                        key={index} 
                        href="#"
                        className="block group"
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">
                            {index + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                              {post.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              조회수 {post.views}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </CardContent>
                </Card>

                {/* Newsletter */}
                <Card className="bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle className="text-lg">뉴스레터 구독</CardTitle>
                    <CardDescription className="text-primary-foreground/70">
                      최신 노동법 소식을 이메일로 받아보세요.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Input 
                      type="email"
                      placeholder="이메일 주소"
                      className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                    />
                    <Button variant="secondary" className="w-full">
                      구독하기
                    </Button>
                    <p className="text-xs text-primary-foreground/60">
                      주 1회 발송 | 언제든 구독 취소 가능
                    </p>
                  </CardContent>
                </Card>

                {/* Categories Widget */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">카테고리</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {categories.slice(1).map((category, index) => (
                        <li key={index}>
                          <Link 
                            href="#"
                            className="flex items-center justify-between py-2 text-sm hover:text-primary transition-colors"
                          >
                            <span>{category.name}</span>
                            <Badge variant="secondary" className="text-xs">
                              {category.count}
                            </Badge>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* CTA Card */}
                <Card className="bg-muted">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-card-foreground mb-2">
                      노무 상담이 필요하신가요?
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      전문가와 무료 상담을 진행해보세요.
                    </p>
                    <Button className="w-full gap-2" asChild>
                      <Link href="/about">
                        상담 신청하기
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
