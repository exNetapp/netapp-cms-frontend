import type { Metadata } from "next";
import { SITE_URL } from "./config";
import type { SeoBlock } from "./types";

/** Converts the CMS SEO block into Next.js metadata. */
export function buildMetadata(seo: SeoBlock, fallbackTitle: string, path: string, fallbackDescription = "", image?: string | null): Metadata {
  const title = seo.meta_title || fallbackTitle;
  const description = seo.meta_description || fallbackDescription || undefined;
  const ogImage = seo.og_image || image || undefined;
  const robots = (seo.robots || "index,follow").split(",");
  return {
    title,
    description,
    alternates: { canonical: seo.canonical_url || `${SITE_URL}${path}` },
    robots: { index: robots[0] !== "noindex", follow: robots[1] !== "nofollow" },
    openGraph: { title, description, url: `${SITE_URL}${path}`, images: ogImage ? [ogImage] : undefined },
    twitter: { card: ogImage ? "summary_large_image" : "summary", title, description },
  };
}
