import { MessageSquare, Mic, Hash, Users } from "lucide-react";

/**
 * Features Section Component
 * 앱 주요 기능 소개
 */
export function FeaturesSection() {
  const features = [
    {
      id: "chat",
      title: "실시간 채팅",
      description: "빠르고 안정적인 텍스트 채팅으로 즉시 대화를 나눠보세요",
      icon: MessageSquare,
    },
    {
      id: "voice",
      title: "음성 채팅",
      description: "고품질 음성 채팅으로 더욱 생생한 대화를 경험하세요",
      icon: Mic,
    },
    {
      id: "channels",
      title: "3가지 채널",
      description: "광장, 수다, 게임 채널에서 원하는 주제로 대화하세요",
      icon: Hash,
    },
    {
      id: "friends",
      title: "친구 시스템",
      description: "마음에 드는 사람을 친구로 추가하고 계속 소통하세요",
      icon: Users,
    },
  ];

  return (
    <section className="py-24 bg-muted/50">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            주요 기능
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            SI App이 제공하는 다양한 기능을 경험해보세요
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
