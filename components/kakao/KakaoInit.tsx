"use client";

import { useEffect } from "react";
import Script from "next/script";

/**
 * Kakao SDK Initialization Component
 * Client Component로 Kakao SDK 로드 및 초기화
 */
export function KakaoInit() {
  useEffect(() => {
    // SDK 로드 확인 및 초기화
    const initKakao = () => {
      if (typeof window !== "undefined" && window.Kakao) {
        if (!window.Kakao.isInitialized()) {
          const kakaoAppKey =
            process.env.NEXT_PUBLIC_KAKAO_APP_KEY;
          if (kakaoAppKey) {
            window.Kakao.init(kakaoAppKey);
            console.log(
              "Kakao SDK initialized:",
              window.Kakao.isInitialized()
            );
          } else {
            console.warn(
              "Kakao App Key not found in environment variables"
            );
          }
        }
      }
    };

    // SDK가 로드될 때까지 대기
    const checkInterval = setInterval(() => {
      if (typeof window !== "undefined" && window.Kakao) {
        initKakao();
        clearInterval(checkInterval);
      }
    }, 100);

    // 클린업
    return () => clearInterval(checkInterval);
  }, []);

  return (
    <Script
      src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js"
      integrity="sha384-TiCUE00h+ujBKhrUH2ultr1zp8PfYlSFsnXw2ARB1uqHAVMKt+Sxe8sM5bzG7kE5"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
