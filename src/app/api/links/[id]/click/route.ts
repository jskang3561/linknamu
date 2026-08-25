import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const db = await getDb();
  await db
    .collection("linkClicks")
    .updateOne(
      { linkId: params.id },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true }
    );

  return NextResponse.json({ ok: true });
}
