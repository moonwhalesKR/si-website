import Link from "next/link";
import { KakaoChannelButton } from "@/components/kakao/KakaoChannelButton";

/**
 * Footer Component
 * Server Component
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">SI App</h3>
            <p className="text-sm text-muted-foreground mb-4">
              익명으로 즐기는 음성 채팅 앱
              <br />
              신선한 자극!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">바로가기</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  회사 소개
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  앱 기능
                </Link>
              </li>
              <li>
                <Link
                  href="/download"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  다운로드
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-sm font-semibold mb-4">문의하기</h3>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                카카오톡 채널로 문의하세요
              </p>
              <KakaoChannelButton
                variant="chat"
                size="sm"
                buttonVariant="outline"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t">
          <p className="text-sm text-center text-muted-foreground">
            © {currentYear} SI App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
