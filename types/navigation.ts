/**
 * Navigation Type Definitions
 */

export interface INavItem {
  /**
   * 메뉴 이름
   */
  name: string;

  /**
   * 메뉴 경로
   */
  href: string;

  /**
   * 메뉴 설명 (선택사항)
   */
  description?: string;

  /**
   * 외부 링크 여부
   */
  external?: boolean;

  /**
   * 하위 메뉴 (선택사항)
   */
  children?: INavItem[];
}

/**
 * 네비게이션 메뉴 목록
 */
export const NAV_ITEMS: INavItem[] = [
  {
    name: "홈",
    href: "/",
    description: "메인 페이지",
  },
  {
    name: "소개",
    href: "/about",
    description: "회사 소개",
  },
  {
    name: "기능",
    href: "/features",
    description: "앱 기능 소개",
  },
  {
    name: "다운로드",
    href: "/download",
    description: "앱 다운로드",
  },
  {
    name: "카카오톡 채널",
    href: "/kakao",
    description: "카카오톡 채널 안내",
  },
];
