import type { MetadataRoute } from "next";
import { getSitemap } from "@/lib/api";
import { SITE_URL } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getSitemap();
  return entries.map((entry) => ({ url: `${SITE_URL}${entry.path}`, lastModified: entry.updated_at }));
}
