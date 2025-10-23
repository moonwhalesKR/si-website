"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, UserPlus } from "lucide-react";

/**
 * Kakao Channel Button Props
 */
interface IKakaoChannelButtonProps {
  /**
   * 버튼 variant
   * - add: 채널 추가
   * - chat: 1:1 채팅
   */
  variant: "add" | "chat";

  /**
   * 버튼 크기 (선택사항)
   */
  size?: "default" | "sm" | "lg" | "icon";

  /**
   * 버튼 스타일 (선택사항)
   */
  buttonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";

  /**
   * 추가 className (선택사항)
   */
  className?: string;
}

/**
 * Kakao Channel Button Component
 * 카카오톡 채널 추가 또는 1:1 채팅 버튼
 */
export function KakaoChannelButton({
  variant,
  size = "default",
  buttonVariant = "default",
  className = "",
}: IKakaoChannelButtonProps) {
  const [isKakaoReady, setIsKakaoReady] = useState(false);
  const [channelId, setChannelId] = useState<string | null>(null);

  useEffect(() => {
    // Kakao SDK 로드 확인
    const checkKakao = () => {
      if (typeof window !== "undefined" && window.Kakao && window.Kakao.isInitialized()) {
        setIsKakaoReady(true);

        // 환경변수에서 채널 ID 가져오기
        const id = process.env.NEXT_PUBLIC_KAKAO_CHANNEL_ID;
        if (id) {
          setChannelId(id);
        } else {
          console.warn("Kakao Channel ID not found in environment variables");
        }
      } else {
        // SDK가 아직 로드되지 않은 경우 재시도
        setTimeout(checkKakao, 100);
      }
    };

    checkKakao();
  }, []);

  const handleClick = () => {
    if (!isKakaoReady) {
      alert("카카오톡 SDK가 로드되지 않았습니다. 잠시 후 다시 시도해주세요.");
      return;
    }

    if (!channelId) {
      alert("카카오톡 채널 ID가 설정되지 않았습니다.");
      return;
    }

    try {
      if (variant === "add") {
        // 채널 추가
        window.Kakao.Channel.addChannel({
          channelPublicId: channelId,
        });
      } else {
        // 1:1 채팅
        window.Kakao.Channel.chat({
          channelPublicId: channelId,
        });
      }
    } catch (error) {
      console.error("Kakao Channel Error:", error);
      alert("카카오톡 채널 실행 중 오류가 발생했습니다.");
    }
  };

  // SDK가 준비되지 않았거나 채널 ID가 없으면 null 반환
  if (!isKakaoReady || !channelId) {
    return null;
  }

  const buttonText = variant === "add" ? "채널 추가" : "채팅하기";
  const Icon = variant === "add" ? UserPlus : MessageCircle;

  return (
    <Button
      onClick={handleClick}
      size={size}
      variant={buttonVariant}
      className={className}
    >
      <Icon className="mr-2 h-4 w-4" />
      {buttonText}
    </Button>
  );
}
