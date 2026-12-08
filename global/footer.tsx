const footerGroups = [
  {
    title: "서비스",
    items: ["서비스 소개", "서비스 등록", "서비스 제보", "업데이트"],
  },
  {
    title: "지원 및 협업",
    items: ["문의하기", "협업 및 제휴", "광고 문의", "오류 신고"],
  },
  {
    title: "정책 및 약관",
    items: ["이용약관", "개인정보처리방침", "쿠키 정책", "콘텐츠 정책", "저작권 정책"],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl space-y-6 px-6 py-8">
        <div className="space-y-1">
          <p className="text-2xl font-semibold tracking-tight">Minkiya</p>
          <p className="text-sm text-muted">세상에는 솔루션이 너무 많다.</p>
          <p className="text-xs text-muted">다양한 서비스를 한 곳에서 찾아보세요.</p>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-y border-border py-6 sm:grid-cols-3">
          {footerGroups.map(({ title, items }) => (
            <section key={title} className="space-y-3">
              <h2 className="text-sm font-medium">{title}</h2>
              <ul className="space-y-3 text-xs text-muted">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Items remain plain text until their destination pages are implemented. */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <small className="text-xs">© 2026 Minkiya. All rights reserved.</small>
          <span lang="ko">한국어</span>
        </div>
      </div>
    </footer>
  );
}
