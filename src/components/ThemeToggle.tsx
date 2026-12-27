"use client";

export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // 저장소가 막힌 브라우저에서는 현재 화면에만 적용됩니다.
    }
  }

  // 아이콘은 CSS로 바꿔 서버와 클라이언트의 렌더링 결과를 같게 유지합니다.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="라이트/다크 모드 전환"
      className="flex h-11 w-11 items-center justify-center rounded-full text-lg transition-colors hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 dark:focus-visible:outline-orange-300 dark:hover:bg-white/10"
    >
      <span aria-hidden="true" className="dark:hidden">🌙</span>
      <span aria-hidden="true" className="hidden dark:inline">☀️</span>
    </button>
  );
}
