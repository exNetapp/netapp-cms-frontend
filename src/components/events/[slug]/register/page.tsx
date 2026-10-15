import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormRunner from "@/components/forms/FormRunner";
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
  return {
    title: event ? `Register: ${event.title}` : "Register",
    robots: { index: false, follow: false },
  };
}

export default async function RegisterPage({ params }: Params) {
  const { slug } = await params;
  const event = await loadEvent(slug);
  if (!event) notFound();

  const when = event.start
    ? new Intl.DateTimeFormat("en-IN", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }).format(new Date(event.start))
    : null;

  return (
    <>
      {/* Legacy registration banner */}
      <section className="banner-wraper-apply-now">
        <div className="container-fluid">
          <div className="banner">
            <div className="row">
              <div className="col-lg-12 col-md-12 col-sm-12 col-12 mb-4"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="grey-bg4 section-space pt-0" id="signUpFormwrap">
        <section className="section-space pb-2">
          <div className="container">
            <h2 className="heading3 mb-5">
              {event.title}
            </h2>
            {(when || event.location) && (
              <p className="mb-4 text-muted">{[when, event.location].filter(Boolean).join(" · ")}</p>
            )}
            <p>
              <a href={`/news-events/${event.slug}`} className="n-crimson">
                <i className="fa-solid fa-arrow-left me-1"></i> About this event
              </a>
            </p>
          </div>
        </section>

        <section className="applyNow">
          <div className="container">
            <FormRunner
              schemaUrl={`/api/forms/registration/${encodeURIComponent(slug)}`}
              submitUrl={`/api/forms/registration/${encodeURIComponent(slug)}`}
              submitLabel="Register"
            />
          </div>
        </section>
      </div>
    </>
  );
}
