import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { ScreenshotsSection } from "@/components/home/ScreenshotsSection";
import { DownloadCTA } from "@/components/home/DownloadCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "신선한 자극 - 익명 음성 채팅 앱",
  description: "익명으로 즐기는 음성 채팅 앱, 신선한 자극에서 새로운 사람들과 자유롭게 소통하세요",
  openGraph: {
    title: "신선한 자극 - 익명 음성 채팅 앱",
    description: "익명으로 즐기는 음성 채팅 앱",
    type: "website",
    locale: "ko_KR",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ScreenshotsSection />
      <DownloadCTA />
    </>
  );
}
