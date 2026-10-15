export interface Cohort { number: number; label: string; year: number | null }
export interface SeoBlock {
  meta_title: string; meta_description: string; og_image: string | null;
  canonical_url: string; robots: string; schema_json: unknown;
}
export interface SocialLink { platform: string; url: string }
export interface SiteSettings {
  site_name: string; site_tagline: string; logo: string | null; footer_logo: string | null;
  favicon: string | null; contact_email: string; phone: string; full_address: string;
  map_embed_url: string; default_meta_title: string; default_meta_description: string;
  default_og_image: string | null; linkedin_partner_id: string; google_analytics_id: string;
  social_links: SocialLink[];
}
export interface NavItem {
  id: number; title: string; group: string; href: string; description: string;
  icon: string | null; open_in_new_tab: boolean; order: number; children: NavItem[];
}
export type Navigation = Partial<Record<"header" | "footer" | "topbar" | "mobile", NavItem[]>>;

export interface Startup {
  name: string; slug: string; short_description: string; logo: string | null; website_url: string;
  category: string; cohort: Cohort | null; is_excellerate_her: boolean; is_featured: boolean;
}
export interface Person {
  name: string; person_type: string; role: string; company: string; bio: string;
  photo: string | null; expertise: string; linkedin_url: string; is_featured: boolean;
}
export interface Testimonial {
  quote: string; video_file: string | null; person_name: string; person_role: string;
  company: string; photo: string | null; company_logo: string | null;
}
export interface Faq { id: number; question: string; answer: string; category: string }
export interface Offering { title: string; subtitle: string; description: string; image: string | null; cta_label: string; cta_url: string }
export interface Stat { value: string; label: string }
export interface NewsItem {
  title: string; slug: string; kind: string; summary: string; cover_image: string | null;
  cover_image_alt: string; published_at: string | null; year: number | null; event_start: string | null;
  event_end: string | null; event_status: string | null; location: string; external_url: string;
  tags: string[]; is_featured: boolean;
}
export interface NewsDetail extends NewsItem { body: string; seo: SeoBlock }
export interface GalleryImage {
  image: string; variants: Record<string, string>; width: number | null; height: number | null;
  alt_text: string; title: string; credit: string;
}
export interface GalleryAlbum {
  title: string; slug: string; description: string; cohort: Cohort | null; cover: string | null;
  image_count: number; images: GalleryImage[];
}
export interface VideoItem { title: string; youtube_url: string; youtube_id: string; video_file: string | null; thumbnail: string | null }
export interface MapCountry { name: string; map_class: string; logos: { name: string; logo: string | null }[] }

export interface CardData { title?: string; text?: string; link?: string; image?: string }

export type SectionType =
  | "hero" | "rich_text" | "card_grid" | "stats" | "cta" | "faq" | "team_grid" | "startup_grid"
  | "testimonials" | "news_list" | "gallery" | "portfolio_map" | "video_list" | "offerings"
  | "application_form";

export interface Section {
  id: number; type: SectionType; heading: string; image: string | null;
  data: Record<string, unknown> & { cards?: CardData[] };
  content: Record<string, any>;
}
export interface PagePayload {
  title: string; slug: string; path: string; template_key: string; updated_at: string;
  seo: SeoBlock; sections: Section[];
}
export interface RedirectRule { old_path: string; new_path: string; status_code: number }

export interface FormField {
  name: string; label: string; kind: "text" | "textarea" | "email" | "tel" | "url" | "radio" | "select" | "file" | "advisors";
  required: boolean; max_length: number; choices: { value: string; label: string }[]; help_text: string; maximum: number | null;
}
export interface FormSchema {
  key: string; version: string; token: string; max_file_mb: number;
  steps: { title: string; fields: FormField[] }[];
  captcha: { provider: "" | "recaptcha" | "hcaptcha"; site_key: string };
  event?: { title: string; slug: string; start: string | null; location: string; status: string | null };
  open?: boolean;
}
