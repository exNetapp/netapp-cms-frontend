/** Small helpers for rendering the original site's markup from CMS data. */

/** "Fuel your startup's journey" + highlight "startup's journey" -> ["Fuel your", "startup's journey"]. */
export function splitHeading(heading: string, highlight?: string): [string, string] {
  const text = (heading || "").trim();
  if (highlight && text.endsWith(highlight)) return [text.slice(0, text.length - highlight.length).trim(), highlight];
  const words = text.split(/\s+/);
  if (words.length < 3) return [text, ""];
  const keep = Math.ceil(words.length / 2);
  return [words.slice(0, keep).join(" "), words.slice(keep).join(" ")];
}

/** "Co-Founder, Business Designer" -> ["Co-Founder,", "Business Designer"] (two lines, like the original). */
export function splitRole(role: string): string[] {
  const text = (role || "").trim();
  const at = text.indexOf(", ");
  if (at < 0) return text ? [text] : [];
  return [text.slice(0, at + 1), text.slice(at + 2)];
}

/** Adds a CSS class to every <p> of a sanitised HTML string. */
export function paragraphClass(html: string, className: string): string {
  return (html || "").replace(/<p(\s[^>]*)?>/g, (_m, attrs = "") =>
    /class="/.test(attrs) ? `<p${attrs.replace(/class="/, `class="${className} `)}>` : `<p class="${className}"${attrs}>`);
}

export const BANNER_CLASS: Record<string, string> = {
  home: "banner-wraper",
  "about-us": "banner-wraper-about",
  excellerateher: "banner-wraper-excellerateher",
  "program-offerings": "banner-wraper-Program-offerings",
  "news-events": "banner-wraper-news",
  insights: "banner-wraper-insight",
  gallery: "banner-wraper-gallery",
  faqs: "banner-wraper-about",
  "contact-us": "banner-wraper-contact-us",
  "apply-now": "banner-wraper-apply-now2",
};
