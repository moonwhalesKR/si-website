import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Apple, PlayCircle } from "lucide-react";
import { KakaoChannelButton } from "@/components/kakao/KakaoChannelButton";

/**
 * Download CTA Section Component
 * 다운로드 및 카카오 채널 추가 CTA
 */
export function DownloadCTA() {
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL || "#coming-soon";
  const googlePlayUrl = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL || "#coming-soon";

  return (
    <section className="py-24 bg-gradient-to-b from-background to-primary/5">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Heading */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              지금 바로 시작하세요
            </h2>
            <p className="text-lg text-muted-foreground">
              SI App을 다운로드하고 새로운 사람들과 자유롭게 대화하세요
            </p>
          </div>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href={appStoreUrl}>
                <Apple className="mr-2 h-5 w-5" />
                App Store에서 다운로드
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
                Google Play에서 다운로드
              </Link>
            </Button>
          </div>

          {/* Divider */}
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-background px-4 text-muted-foreground">
                또는
              </span>
            </div>
          </div>

          {/* Kakao Channel */}
          <div className="space-y-4">
            <p className="text-muted-foreground">
              카카오톡 채널로 소식을 받아보세요
            </p>
            <div className="flex justify-center">
              <KakaoChannelButton
                variant="add"
                size="lg"
                buttonVariant="outline"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
