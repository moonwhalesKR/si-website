import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Apple, PlayCircle, Smartphone, Cpu, HardDrive } from "lucide-react";

export const metadata: Metadata = {
  title: "다운로드 | 신선한 자극",
  description: "신선한 자극을 iOS 및 Android에서 다운로드하세요",
  openGraph: {
    title: "다운로드 | 신선한 자극",
    description: "신선한 자극을 iOS 및 Android에서 다운로드하세요",
    type: "website",
    locale: "ko_KR",
  },
};

export default function DownloadPage() {
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL || "#coming-soon";
  const googlePlayUrl = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL || "#coming-soon";
  const isComingSoon = appStoreUrl === "#coming-soon" || googlePlayUrl === "#coming-soon";

  // JSON-LD 구조화 데이터
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "name": "신선한 자극",
    "description": "익명으로 즐기는 음성 채팅 앱",
    "operatingSystem": "iOS, Android",
    "applicationCategory": "SocialNetworkingApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "KRW",
    },
  };

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container px-4 py-16 md:py-24">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            신선한 자극 다운로드
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            iOS와 Android에서 신선한 자극을 만나보세요
          </p>
        </div>

        {/* Coming Soon Badge */}
        {isComingSoon && (
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">📱 출시 예정</span>
            </div>
            <p className="text-muted-foreground mt-4">
              곧 만나요! 카카오톡 채널을 추가하고 출시 소식을 가장 먼저 받아보세요.
            </p>
          </div>
        )}

        {/* Download Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-64 h-16 text-lg"
          >
            <Link href={appStoreUrl}>
              <Apple className="mr-3 h-6 w-6" />
              App Store
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-64 h-16 text-lg"
          >
            <Link href={googlePlayUrl}>
              <PlayCircle className="mr-3 h-6 w-6" />
              Google Play
            </Link>
          </Button>
        </div>

        {/* System Requirements */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            시스템 요구사항
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* iOS */}
            <div className="bg-muted/50 rounded-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Apple className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">iOS</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">최소 버전</p>
                    <p className="text-sm text-muted-foreground">iOS 14.0 이상</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">권장 버전</p>
                    <p className="text-sm text-muted-foreground">iOS 15.0 이상</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <HardDrive className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">필요 용량</p>
                    <p className="text-sm text-muted-foreground">약 50MB</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Android */}
            <div className="bg-muted/50 rounded-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <PlayCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Android</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">최소 버전</p>
                    <p className="text-sm text-muted-foreground">Android 6.0 이상</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">권장 버전</p>
                    <p className="text-sm text-muted-foreground">Android 8.0 이상</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <HardDrive className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">필요 용량</p>
                    <p className="text-sm text-muted-foreground">약 60MB</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">
              설치 문제가 있나요?
            </h3>
            <p className="text-muted-foreground mb-6">
              카카오톡 채널로 문의하시면 빠르게 도움을 드리겠습니다.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link href="/kakao">
                카카오톡 채널 바로가기
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
