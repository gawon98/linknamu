import { NextResponse } from "next/server";
import { getClickCounts } from "@/lib/clicks";

// 빌드 시점 값이 굳지 않도록 요청마다 DB에서 읽습니다.
export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수를 한 번에 반환합니다. 예: { "github": 42 } */
export async function GET() {
  const counts = await getClickCounts();
  if (!counts) {
    return NextResponse.json(
      { error: "클릭 수를 불러올 수 없습니다." },
      { status: 503 },
    );
  }
  return NextResponse.json(counts, { headers: { "Cache-Control": "no-store" } });
}
