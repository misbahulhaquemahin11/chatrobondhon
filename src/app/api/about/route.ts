import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [advisers, team] = await Promise.all([
    db.adviser.findMany({ orderBy: { order: "asc" } }),
    db.teamMember.findMany({ orderBy: { order: "asc" } }),
  ]);
  return NextResponse.json({ advisers, team });
}
