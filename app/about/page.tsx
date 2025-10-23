import type { Metadata } from "next";
import { Target, Users, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "회사 소개 | SI App",
  description: "SI App을 만드는 팀과 우리의 비전을 소개합니다",
  openGraph: {
    title: "회사 소개 | SI App",
    description: "SI App을 만드는 팀과 우리의 비전을 소개합니다",
    type: "website",
    locale: "ko_KR",
  },
};

export default function AboutPage() {
  return (
    <div className="container px-4 py-16 md:py-24">
      {/* Page Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          회사 소개
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          SI App을 만드는 우리의 이야기
        </p>
      </div>

      {/* Company Intro */}
      <section className="mb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-muted/50 rounded-lg p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              SI App은 무엇인가요?
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                SI App은 익명으로 새로운 사람들과 자유롭게 소통할 수 있는 음성 채팅 플랫폼입니다.
              </p>
              <p>
                우리는 사람들이 부담 없이 자신의 생각을 나누고, 다양한 주제로 대화하며,
                새로운 친구를 만날 수 있는 공간을 만들고자 합니다.
              </p>
              <p>
                "신선한 자극"이라는 슬로건처럼, 일상에서 새로운 활력을 찾을 수 있도록
                다채로운 채널과 기능을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mb-24">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          우리의 비전
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Mission 1 */}
          <div className="bg-background rounded-lg p-6 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              자유로운 소통
            </h3>
            <p className="text-sm text-muted-foreground">
              익명성을 바탕으로 누구나 부담 없이 자신의 생각을 표현하고 소통할 수 있는 공간을 제공합니다.
            </p>
          </div>

          {/* Mission 2 */}
          <div className="bg-background rounded-lg p-6 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              새로운 만남
            </h3>
            <p className="text-sm text-muted-foreground">
              다양한 배경을 가진 사람들과 만나 새로운 관점을 배우고 친구를 사귈 수 있는 기회를 만듭니다.
            </p>
          </div>

          {/* Mission 3 */}
          <div className="bg-background rounded-lg p-6 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              신선한 경험
            </h3>
            <p className="text-sm text-muted-foreground">
              일상에 활력을 더하는 새로운 대화 경험을 제공하여 사용자들에게 즐거움을 선사합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            우리의 가치
          </h2>
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-lg font-semibold mb-2">
                안전한 커뮤니티
              </h3>
              <p className="text-muted-foreground">
                모든 사용자가 안전하고 편안하게 대화할 수 있는 환경을 만들기 위해 노력합니다.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-lg font-semibold mb-2">
                사용자 중심
              </h3>
              <p className="text-muted-foreground">
                사용자의 피드백을 적극 반영하여 지속적으로 서비스를 개선합니다.
              </p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-lg font-semibold mb-2">
                혁신과 도전
              </h3>
              <p className="text-muted-foreground">
                새로운 기술과 아이디어를 통해 더 나은 소통 경험을 만들어갑니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
