# SI Website

**SI App(신선한 자극)** 익명 음성 채팅 앱을 소개하는 공식 홈페이지입니다.

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Form**: React Hook Form + Zod
- **Theme**: next-themes

## 색상 스키마

- **Primary**: `#B33232` (빨간색)
- **Dark**: `#1f1f1f` (검은색)
- **White**: 흰색

## 개발 환경 설정

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 변수들을 설정하세요:

```env
NEXT_PUBLIC_KAKAO_APP_KEY=your_kakao_app_key
NEXT_PUBLIC_KAKAO_CHANNEL_ID=_your_kakao_channel_id
NEXT_PUBLIC_APP_STORE_URL=https://apps.apple.com/your-app-url
NEXT_PUBLIC_GOOGLE_PLAY_URL=https://play.google.com/store/apps/your-app-url
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> `.env.example` 파일을 참고하여 작성할 수 있습니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
2025_10_si_website/
├── app/              # Next.js App Router
├── components/       # React 컴포넌트
│   ├── ui/          # shadcn/ui 컴포넌트
│   ├── layout/      # 레이아웃 컴포넌트
│   ├── home/        # 홈페이지 섹션
│   └── kakao/       # 카카오톡 관련
├── lib/             # 유틸리티 함수
├── types/           # TypeScript 타입 정의
└── public/          # 정적 파일
```

## 주요 기능

- 카카오톡 채널 연동
- 앱 다운로드 링크 (iOS/Android)
- SEO 최적화 (구조화 데이터)
- 반응형 디자인

## 빌드

```bash
npm run build
```

## 라이센스

Copyright © 2025 SI App. All rights reserved.
