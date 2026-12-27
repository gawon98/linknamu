"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  /** DB를 쓸 수 없으면 null이며, 이때 클릭 수를 숨깁니다. */
  initialCount: number | null;
};

export default function LinkCard({ link, initialCount }: LinkCardProps) {
  const [count, setCount] = useState(initialCount);

  async function recordClick() {
    try {
      // keepalive: 페이지를 떠나도 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${link.id}`, {
        method: "POST",
        keepalive: true,
      });
      if (response.ok) setCount((prev) => (prev === null ? null : prev + 1));
    } catch {
      // 집계에 실패해도 링크 이동은 막지 않습니다.
    }
  }

  return (
    <a
      href={link.url}
      // 메일 링크는 빈 새 탭이 남지 않도록 현재 탭에서 엽니다.
      target={link.url.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      onClick={recordClick}
      // 가운데 버튼으로 새 탭을 여는 경우도 집계합니다.
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      className="flex min-h-[4.75rem] items-center gap-4 rounded-3xl border border-white/70 bg-white/45 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_30px_-14px_rgba(154,88,52,0.35)] backdrop-blur-xl transition-colors duration-200 hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_30px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.12] dark:focus-visible:outline-orange-300"
    >
      <span aria-hidden="true" className="w-8 shrink-0 text-center text-2xl leading-none drop-shadow-[0_1px_2px_rgba(120,66,38,0.45)]">
        {link.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold tracking-tight">{link.title}</span>
        {link.description && (
          <span className="mt-0.5 block text-sm text-stone-600 [overflow-wrap:anywhere] dark:text-stone-300">
            {link.description}
          </span>
        )}
      </span>
      {count !== null && (
        <span className="shrink-0 text-xs tabular-nums text-stone-600 dark:text-stone-300">
          클릭 {count.toLocaleString("ko-KR")}
        </span>
      )}
    </a>
  );
}
