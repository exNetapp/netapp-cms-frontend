import { NextResponse, type NextRequest } from "next/server";
import { getRedirects } from "@/lib/api";

/**
 * Sends old legacy addresses (such as /about-us.html) to their new pages with a permanent redirect,
 * so search rankings carry over. The rules come from the CMS and are remembered for 5 minutes.
 */
let cache: { at: number; rules: Map<string, { to: string; status: number }> } | null = null;

async function rules() {
  if (cache && Date.now() - cache.at < 300_000) return cache.rules;
  const rows = await getRedirects();
  const map = new Map(rows.map((r) => [r.old_path, { to: r.new_path, status: r.status_code }]));
  if (rows.length) cache = { at: Date.now(), rules: map };
  return map;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.endsWith(".html")) return NextResponse.next();
  const hit = (await rules()).get(pathname);
  if (!hit) return NextResponse.next();
  const target = new URL(hit.to, request.url);
  return NextResponse.redirect(target, hit.status === 302 ? 302 : 301);
}

export const config = { matcher: ["/((?!_next/|api/|fonts/|favicon.ico).*\\.html)"] };
