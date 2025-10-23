import type { Metadata } from "next";
import { MessageSquare, Mic, Hash, Users, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "앱 기능 | 신선한 자극",
  description: "신선한 자극의 다양한 기능을 자세히 알아보세요",
  openGraph: {
    title: "앱 기능 | 신선한 자극",
    description: "신선한 자극의 다양한 기능을 자세히 알아보세요",
    type: "website",
    locale: "ko_KR",
  },
};

export default function FeaturesPage() {
  const features = [
    {
      id: "chat",
      title: "실시간 텍스트 채팅",
      description: "빠르고 안정적인 메시지 전송으로 실시간 대화를 즐기세요. 이모티콘과 다양한 표현 방식으로 감정을 전달할 수 있습니다.",
      icon: MessageSquare,
      details: [
        "초고속 메시지 전송",
        "읽음 표시 기능",
        "이모티콘 지원",
        "대화 기록 저장",
      ],
    },
    {
      id: "voice",
      title: "고품질 음성 채팅",
      description: "Agora SDK 기반의 고품질 음성 채팅으로 생생한 대화를 나누세요. 낮은 지연시간과 뛰어난 음질을 자랑합니다.",
      icon: Mic,
      details: [
        "HD 음질 지원",
        "낮은 지연시간",
        "노이즈 캔슬링",
        "에코 제거 기능",
      ],
    },
    {
      id: "channels",
      title: "3가지 채널",
      description: "광장, 수다, 게임 채널에서 원하는 주제로 자유롭게 대화하세요. 각 채널은 고유한 분위기와 특색을 가지고 있습니다.",
      icon: Hash,
      details: [
        "광장: 자유로운 주제 토론",
        "수다: 가벼운 일상 대화",
        "게임: 게임 관련 소통",
        "채널별 맞춤 기능",
      ],
    },
    {
      id: "friends",
      title: "친구 시스템",
      description: "마음에 드는 사람을 친구로 추가하고 지속적으로 소통하세요. 친구 목록에서 온라인 상태를 확인할 수 있습니다.",
      icon: Users,
      details: [
        "친구 추가/관리",
        "온라인 상태 표시",
        "친구와 1:1 채팅",
        "친구 알림 기능",
      ],
    },
    {
      id: "rooms",
      title: "공개방 & 비밀방",
      description: "공개방에서 많은 사람들과 대화하거나, 비밀방을 만들어 친한 친구들과만 소통하세요.",
      icon: Lock,
      details: [
        "공개방 자유 입장",
        "비밀방 비밀번호 설정",
        "방장 권한 관리",
        "최대 20명 동시 참여",
      ],
    },
  ];

  return (
    <div className="container px-4 py-16 md:py-24">
      {/* Page Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          앱 기능
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          신선한 자극이 제공하는 다양한 기능을 자세히 알아보세요
        </p>
      </div>

      {/* Features List */}
      <div className="max-w-4xl mx-auto space-y-12">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const isEven = index % 2 === 0;

          return (
            <div
              key={feature.id}
              className={`flex flex-col md:flex-row gap-8 items-start ${
                isEven ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Icon & Title */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">
                  {feature.title}
                </h2>
                <p className="text-muted-foreground mb-4">
                  {feature.description}
                </p>

                {/* Details */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {feature.details.map((detail, i) => (
                    <li
                      key={i}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Section */}
      <div className="mt-24 text-center">
        <div className="bg-muted/50 rounded-lg p-8 md:p-12 max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            더 많은 기능이 준비 중입니다
          </h2>
          <p className="text-muted-foreground mb-6">
            신선한 자극은 지속적으로 업데이트되어 더 나은 경험을 제공합니다.
            <br />
            출시 소식을 가장 먼저 받아보세요!
          </p>
        </div>
      </div>
    </div>
  );
}
