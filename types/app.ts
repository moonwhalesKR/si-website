/**
 * App Type Definitions
 */

/**
 * 앱 기능 인터페이스
 */
export interface IAppFeature {
  /**
   * 기능 ID
   */
  id: string;

  /**
   * 기능 제목
   */
  title: string;

  /**
   * 기능 설명
   */
  description: string;

  /**
   * 아이콘 이름 (lucide-react)
   */
  icon: string;

  /**
   * 이미지 URL (선택사항)
   */
  image?: string;
}

/**
 * 앱 다운로드 플랫폼
 */
export type AppPlatform = "ios" | "android";

/**
 * 앱 다운로드 링크 인터페이스
 */
export interface IAppDownloadLink {
  /**
   * 플랫폼
   */
  platform: AppPlatform;

  /**
   * 플랫폼 표시명
   */
  label: string;

  /**
   * 다운로드 URL
   */
  url: string;

  /**
   * 아이콘 이름
   */
  icon: string;
}

/**
 * 시스템 요구사항
 */
export interface ISystemRequirement {
  /**
   * 플랫폼
   */
  platform: AppPlatform;

  /**
   * 최소 OS 버전
   */
  minVersion: string;

  /**
   * 권장 OS 버전
   */
  recommendedVersion?: string;

  /**
   * 필요 용량
   */
  storageRequired: string;
}
