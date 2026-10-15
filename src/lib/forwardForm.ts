import { API_URL } from "./config";

const MAX_BYTES = 12 * 1024 * 1024; // 10 MB file + the other answers

/** The real visitor address, as set by the web server in front of us (the last entry cannot be forged by the visitor). */
function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",").pop()!.trim();
  return request.headers.get("x-real-ip") ?? "";
}

const fail = (status: number, message: string) =>
  Response.json({ errors: { _form: [message] } }, { status, headers: { "Cache-Control": "no-store" } });

/** Passes a form request on to Django, so the browser only ever talks to this website. */
export async function forwardForm(request: Request, path: string): Promise<Response> {
  const headers: Record<string, string> = {};
  const ip = clientIp(request);
  if (ip) headers["x-forwarded-for"] = ip;

  const init: RequestInit = { method: request.method, headers, cache: "no-store" };
  if (request.method === "POST") {
    const length = Number(request.headers.get("content-length") ?? 0);
    if (length > MAX_BYTES) return fail(413, "The upload is too large. Please keep the file under 10 MB.");
    // Read the whole (size-capped) body first. Django's server needs a known length, not a stream.
    const body = Buffer.from(await request.arrayBuffer());
    if (body.length > MAX_BYTES) return fail(413, "The upload is too large. Please keep the file under 10 MB.");
    headers["content-type"] = request.headers.get("content-type") ?? "application/octet-stream";
    init.body = body;
  }

  try {
    const upstream = await fetch(`${API_URL}${path}`, init);
    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: { "Content-Type": upstream.headers.get("content-type") ?? "application/json", "Cache-Control": "no-store" },
    });
  } catch {
    return fail(502, "We could not reach the server. Please try again in a moment.");
  }
}
