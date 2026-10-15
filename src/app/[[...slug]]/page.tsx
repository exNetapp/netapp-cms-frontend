import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionList } from "@/components/sections";
import { PAGE_LAYOUTS } from "@/components/pages";
import { getPage, getSiteSettings } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug?: string[] }> };

// Pages are built on first visit, cached, and refreshed when the CMS tells us content changed.
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

const slugOf = (parts?: string[]) => (parts && parts.length ? parts.join("/") : "home");

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slugOf(slug));
  if (!page) return {};
  const hero = page.sections.find((s) => s.type === "hero");
  const meta = buildMetadata(page.seo, page.title, page.path, "", hero?.image);
  if (page.slug === "home" && !page.seo.meta_title) {
    // The home page uses the site-wide title ("NetApp Excellerator Program: ..."), not the word "Home".
    const settings = await getSiteSettings();
    const title = settings?.default_meta_title || settings?.site_name;
    if (title) {
      meta.title = { absolute: title };
      meta.description = meta.description ?? (settings?.default_meta_description || undefined);
    }
  }
  return meta;
}

export default async function CmsPage({ params }: Params) {
  const { slug } = await params;
  const page = await getPage(slugOf(slug));
  if (!page) notFound();

  const isHome = page.slug === "home";
  return (
    <>
      {page.sections.length === 0 && (
        <section className="section">
          <div className="container"><h1>{page.title}</h1></div>
        </section>
      )}
      {(() => {
        const Layout = PAGE_LAYOUTS[page.slug];
        return Layout ? <Layout sections={page.sections} /> : <SectionList sections={page.sections} pageSlug={page.slug} />;
      })()}
    </>
  );
}
