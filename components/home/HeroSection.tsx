import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Apple, PlayCircle } from "lucide-react";

/**
 * Hero Section Component
 * 홈페이지 메인 섹션
 */
export function HeroSection() {
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL || "#coming-soon";
  const googlePlayUrl = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL || "#coming-soon";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
      <div className="container px-4 py-24 md:py-32">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Logo Placeholder */}
          <div className="w-32 h-32 bg-primary/20 rounded-3xl flex items-center justify-center">
            <span className="text-4xl font-bold text-primary">자극</span>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              신선한 자극
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-primary">
              익명 음성 채팅 앱
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            익명으로 즐기는 음성 채팅 앱
            <br />
            새로운 사람들과 자유롭게 소통하세요
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href={appStoreUrl}>
                <Apple className="mr-2 h-5 w-5" />
                App Store
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Link href={googlePlayUrl}>
                <PlayCircle className="mr-2 h-5 w-5" />
                Google Play
              </Link>
            </Button>
          </div>

          {/* Coming Soon Badge */}
          {(appStoreUrl === "#coming-soon" || googlePlayUrl === "#coming-soon") && (
            <div className="mt-4">
              <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                📱 출시 예정
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Decorative Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[50%] top-0 h-[800px] w-[800px] -translate-x-[30%] -translate-y-[10%] rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
      </div>
    </section>
  );
}
