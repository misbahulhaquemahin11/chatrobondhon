import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/server-auth";

export async function GET(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const posts = await db.blogPost.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const body = await req.json();
  const { titleEn, titleBn, excerptEn, excerptBn, contentEn, contentBn, authorName, category, coverImage, status } = body ?? {};
  if (!titleEn || !contentEn) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const post = await db.blogPost.create({
    data: {
      titleEn, titleBn: titleBn || titleEn,
      excerptEn: excerptEn || "", excerptBn: excerptBn || excerptEn || "",
      contentEn, contentBn: contentBn || contentEn,
      authorName: authorName || "Admin", category: category || "general",
      coverImage: coverImage || null, status: status || "published",
    },
  });
  return NextResponse.json(post);
}
