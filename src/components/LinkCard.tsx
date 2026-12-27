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
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      // 가운데 버튼으로 새 탭을 여는 경우도 집계합니다.
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      className="flex min-h-16 items-center gap-4 rounded-2xl border border-emerald-900/10 bg-white px-4 py-3 transition-colors hover:border-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-white/10 dark:bg-stone-900 dark:hover:border-emerald-400 dark:focus-visible:outline-emerald-400"
    >
      <span aria-hidden="true" className="text-2xl">
        {link.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{link.title}</span>
        {link.description && (
          <span className="block text-sm text-stone-600 dark:text-stone-400">
            {link.description}
          </span>
        )}
      </span>
      {count !== null && (
        <span className="shrink-0 text-sm tabular-nums text-stone-600 dark:text-stone-400">
          클릭 {count.toLocaleString("ko-KR")}
        </span>
      )}
    </a>
  );
}
