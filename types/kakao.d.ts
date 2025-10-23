/**
 * Kakao SDK Type Definitions
 * @see https://developers.kakao.com/docs/latest/ko/kakaotalk-channel/js
 */

interface Window {
  Kakao: KakaoStatic;
}

interface KakaoStatic {
  /**
   * Kakao SDK 초기화
   * @param appKey 카카오 JavaScript 키
   */
  init: (appKey: string) => void;

  /**
   * SDK 초기화 여부 확인
   * @returns 초기화 여부
   */
  isInitialized: () => boolean;

  /**
   * 카카오톡 채널 API
   */
  Channel: {
    /**
     * 카카오톡 채널 추가
     * @param options 채널 옵션
     */
    addChannel: (options: { channelPublicId: string }) => void;

    /**
     * 카카오톡 채널 1:1 채팅
     * @param options 채널 옵션
     */
    chat: (options: { channelPublicId: string }) => void;
  };

  /**
   * 카카오 링크 API
   */
  Link: {
    /**
     * 카카오 링크 전송
     * @param options 링크 옵션
     */
    sendDefault: (options: any) => void;
  };
}

export {};
