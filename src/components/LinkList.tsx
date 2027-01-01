"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

/** 응답 순서가 뒤바뀌어도 클릭 수가 줄어들지 않도록 더 큰 값을 남깁니다. */
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    async function loadCounts() {
      try {
        const response = await fetch("/api/clicks");
        if (!response.ok) return;
        const loaded: Counts = await response.json();
        setCounts((prev) => mergeCounts(prev, loaded));
      } catch {
        // 불러오지 못하면 0회로 둡니다.
      }
    }
    loadCounts();
  }, []);

  async function recordClick(id: string) {
    try {
      // keepalive: 페이지를 떠나도 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) return;
      const { count }: { count: number } = await response.json();
      setCounts((prev) => mergeCounts(prev, { [id]: count }));
    } catch {
      // 집계에 실패해도 링크 이동은 막지 않습니다.
    }
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onRecordClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
