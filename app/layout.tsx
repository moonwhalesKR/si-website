import type { Metadata } from "next";
import { KakaoInit } from "@/components/kakao/KakaoInit";
import "./globals.css";

export const metadata: Metadata = {
  title: "SI App - 신선한 자극!",
  description: "익명으로 즐기는 음성 채팅 앱, SI App에서 새로운 사람들과 자유롭게 소통하세요.",
  keywords: ["익명 채팅", "음성 채팅", "SI App", "신선한 자극"],
  openGraph: {
    title: "SI App - 신선한 자극!",
    description: "익명으로 즐기는 음성 채팅 앱",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">
        {/* Kakao SDK */}
        <KakaoInit />
        {children}
      </body>
    </html>
  );
}
