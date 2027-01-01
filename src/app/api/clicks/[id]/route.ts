import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 데이터가 쌓이지 않게 합니다.
  if (!links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    const count = await incrementClick(id);
    if (count !== null) {
      return NextResponse.json({ count });
    }
  } catch (error) {
    console.error("클릭 수를 저장하지 못했습니다.", error);
  }
  return NextResponse.json(
    { error: "클릭 수를 저장할 수 없습니다." },
    { status: 503 },
  );
}
