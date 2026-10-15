import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormRunner from "@/components/forms/FormRunner";
import SmartLink from "@/components/ui/SmartLink";
import { API_URL } from "@/lib/config";
import type { FormSchema } from "@/lib/types";

type Params = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic"; // always check whether registration is still open

async function loadEvent(slug: string) {
  try {
    const response = await fetch(`${API_URL}/forms/registration/${encodeURIComponent(slug)}/`, { cache: "no-store" });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`API ${response.status}`);
    return ((await response.json()) as FormSchema).event ?? null;
  } catch (error) {
    console.error(String(error));
    return null;
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const event = await loadEvent(slug);
  return { title: event ? `Register: ${event.title}` : "Register", robots: { index: false, follow: false } };
}

export default async function RegisterPage({ params }: Params) {
  const { slug } = await params;
  const event = await loadEvent(slug);
  if (!event) notFound();

  const when = event.start
    ? new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(event.start))
    : null;

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <p><SmartLink href={`/news-events/${event.slug}`}>← About this event</SmartLink></p>
        <h1>Register: {event.title}</h1>
        {(when || event.location) && <p className="article-meta">{[when, event.location].filter(Boolean).join(" · ")}</p>}
        <FormRunner schemaUrl={`/api/forms/registration/${encodeURIComponent(slug)}`}
                    submitUrl={`/api/forms/registration/${encodeURIComponent(slug)}`} submitLabel="Register" />
      </div>
    </section>
  );
}
