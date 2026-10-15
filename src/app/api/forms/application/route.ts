import { forwardForm } from "@/lib/forwardForm";

export const dynamic = "force-dynamic";

export const GET = (request: Request) => forwardForm(request, "/forms/application/");
export const POST = (request: Request) => forwardForm(request, "/forms/application/");
