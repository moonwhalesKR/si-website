/**
 * Screenshots Section Component
 * 앱 스크린샷 갤러리
 */
export function ScreenshotsSection() {
  // 스크린샷 placeholder 데이터
  const screenshots = [
    {
      id: "1",
      alt: "SI App 메인 화면",
      placeholder: "메인 화면",
    },
    {
      id: "2",
      alt: "SI App 채팅 화면",
      placeholder: "채팅 화면",
    },
    {
      id: "3",
      alt: "SI App 채널 선택",
      placeholder: "채널 선택",
    },
  ];

  return (
    <section className="py-24">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            앱 미리보기
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            SI App의 주요 화면을 미리 확인해보세요
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {screenshots.map((screenshot) => (
            <div
              key={screenshot.id}
              className="bg-muted/50 rounded-2xl aspect-[9/16] flex items-center justify-center border border-border overflow-hidden"
            >
              {/* Placeholder 이미지 */}
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">SI</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {screenshot.placeholder}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            * 실제 앱 화면은 출시 시 업데이트 될 예정입니다
          </p>
        </div>
      </div>
    </section>
  );
}
