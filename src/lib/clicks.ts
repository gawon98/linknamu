import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number };

/** 링크별 클릭 수. DB를 쓸 수 없으면 null을 반환해 페이지는 계속 표시됩니다. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  try {
    const db = await getDb();
    if (!db) return null;
    const docs = await db.collection<ClickDoc>("clicks").find().toArray();
    return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
  } catch (error) {
    console.error("클릭 수를 불러오지 못했습니다.", error);
    return null;
  }
}

/** 클릭 수를 1 늘리고 늘어난 값을 반환합니다. DB가 설정되지 않았으면 null을 반환합니다. */
export async function incrementClick(id: string): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;
  const doc = await db
    .collection<ClickDoc>("clicks")
    .findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
  return doc?.count ?? null;
}
