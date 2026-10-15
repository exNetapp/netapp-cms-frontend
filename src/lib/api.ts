import { API_URL } from "./config";
import type {
  NavItem, Navigation, NewsDetail, NewsItem, PagePayload, RedirectRule, SiteSettings,
} from "./types";

/**
 * Fetches from the Django API with Next.js caching. Every request carries the "content" tag,
 * so one revalidation from Django refreshes every page that used it.
 * Returns null on 404; throws on any other failure so a broken API never gets cached as an empty page.
 */
async function get<T>(path: string, tags: string[] = [], revalidate = 300): Promise<T | null> {
  const response = await fetch(`${API_URL}${path}`, { next: { revalidate, tags: [...tags, "content"] } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API ${response.status} for ${path}`);
  return (await response.json()) as T;
}

/** Like get(), but returns a fallback instead of throwing (for the shared layout, which must always render). */
async function soft<T>(path: string, tags: string[], fallback: T): Promise<T> {
  try {
    return (await get<T>(path, tags)) ?? fallback;
  } catch (error) {
    console.error(String(error));
    return fallback;
  }
}

export const getSiteSettings = () => soft<SiteSettings | null>("/site-settings/", ["site"], null);
export const getNavigation = () => soft<Navigation>("/navigation/", ["navigation", "pages"], {});
export const getPage = (slug: string) => get<PagePayload>(`/pages/${encodeURIComponent(slug)}/`, ["pages"]);
export const getNewsDetail = (slug: string) => get<NewsDetail>(`/news-events/${encodeURIComponent(slug)}/`, ["news"]);
export const getLatestNews = (limit = 3) =>
  soft<{ results: NewsItem[] }>(`/news-events/?page_size=${limit}`, ["news"], { results: [] });
export const getSitemap = () => soft<{ path: string; updated_at: string }[]>("/sitemap/", ["pages", "news"], []);
export const getRedirects = () => soft<RedirectRule[]>("/redirects/", ["redirects"], []);

export type { NavItem };
