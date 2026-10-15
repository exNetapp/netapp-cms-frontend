import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const ALLOWED = new Set([
  "content", "site", "navigation", "pages", "redirects", "documents", "cohorts", "offerings", "stats", "faqs",
  "startups", "map", "people", "testimonials", "news", "videos", "gallery",
]);

function sameSecret(given: string | null, expected: string): boolean {
  if (!given || !expected) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Django calls this when an editor publishes, approves or unpublishes something. */
export async function POST(request: Request) {
  if (!sameSecret(request.headers.get("x-revalidate-secret"), process.env.REVALIDATE_SECRET ?? "")) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as { tags?: unknown };
  const tags = Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === "string" && ALLOWED.has(t)) : [];
  if (!tags.length) return NextResponse.json({ ok: false, error: "no valid tags" }, { status: 400 });
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  return NextResponse.json({ ok: true, tags });
}
