import type { Metadata } from "next";
import { KakaoChannelButton } from "@/components/kakao/KakaoChannelButton";
import { UserPlus, MessageCircle, Bell, Gift } from "lucide-react";

export const metadata: Metadata = {
  title: "카카오톡 채널 | 신선한 자극",
  description: "신선한 자극 카카오톡 채널에서 최신 소식과 이벤트를 확인하세요",
  openGraph: {
    title: "카카오톡 채널 | 신선한 자극",
    description: "신선한 자극 카카오톡 채널에서 최신 소식과 이벤트를 확인하세요",
    type: "website",
    locale: "ko_KR",
  },
};

export default function KakaoPage() {
  const benefits = [
    {
      icon: Bell,
      title: "출시 소식 알림",
      description: "신선한 자극의 출시 소식을 가장 먼저 받아보세요",
    },
    {
      icon: Gift,
      title: "이벤트 & 혜택",
      description: "카카오톡 채널 친구만을 위한 특별 이벤트",
    },
    {
      icon: MessageCircle,
      title: "실시간 문의",
      description: "궁금한 점을 빠르게 물어보고 답변받으세요",
    },
  ];

  return (
    <div className="container px-4 py-16 md:py-24">
      {/* Page Header */}
      <div className="text-center mb-16">
        <div className="w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <MessageCircle className="w-10 h-10 text-yellow-900" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          카카오톡 채널
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          신선한 자극 카카오톡 채널을 추가하고 다양한 소식을 받아보세요
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-24">
        <KakaoChannelButton
          variant="add"
          size="lg"
          className="w-full sm:w-auto"
        />
        <KakaoChannelButton
          variant="chat"
          size="lg"
          buttonVariant="outline"
          className="w-full sm:w-auto"
        />
      </div>

      {/* Benefits */}
      <div className="max-w-4xl mx-auto mb-24">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          채널 친구 혜택
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-muted/50 rounded-lg p-6 text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* How to Use */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          채널 이용 방법
        </h2>
        <div className="space-y-6">
          {/* Step 1 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">
                채널 추가하기
              </h3>
              <p className="text-muted-foreground">
                위의 &ldquo;채널 추가&rdquo; 버튼을 클릭하여 신선한 자극 카카오톡 채널을 추가하세요.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                2
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">
                알림 설정하기
              </h3>
              <p className="text-muted-foreground">
                카카오톡 채널에서 알림을 켜면 중요한 소식을 놓치지 않을 수 있습니다.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                3
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">
                채팅하기
              </h3>
              <p className="text-muted-foreground">
                궁금한 점이 있다면 &ldquo;채팅하기&rdquo; 버튼으로 언제든지 문의하세요.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900 rounded-lg p-8 md:p-12 max-w-2xl mx-auto">
          <UserPlus className="w-12 h-12 text-yellow-600 dark:text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">
            지금 바로 친구 추가하세요!
          </h3>
          <p className="text-muted-foreground mb-6">
            신선한 자극의 최신 소식과 특별한 혜택을 놓치지 마세요
          </p>
          <KakaoChannelButton
            variant="add"
            size="lg"
          />
        </div>
      </div>
    </div>
  );
}
