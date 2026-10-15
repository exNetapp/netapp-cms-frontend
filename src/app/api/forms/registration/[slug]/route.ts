import { forwardForm } from "@/lib/forwardForm";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Context) {
  const { slug } = await params;
  return forwardForm(request, `/forms/registration/${encodeURIComponent(slug)}/`);
}

export async function POST(request: Request, { params }: Context) {
  const { slug } = await params;
  return forwardForm(request, `/forms/registration/${encodeURIComponent(slug)}/`);
}
