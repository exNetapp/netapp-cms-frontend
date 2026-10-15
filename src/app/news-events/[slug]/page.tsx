import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SafeImage from "@/components/ui/SafeImage";
import SmartLink from "@/components/ui/SmartLink";
import { getLatestNews, getNewsDetail } from "@/lib/api";
import { SITE_URL } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNewsDetail(slug);
  if (!news) return {};
  return buildMetadata(news.seo, news.title, `/news-events/${news.slug}`, news.summary, news.cover_image);
}

const dateFormat = new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "long" });

export default async function NewsArticle({ params }: Params) {
  const { slug } = await params;
  const [news, latest] = await Promise.all([getNewsDetail(slug), getLatestNews(4)]);
  if (!news) notFound();

  const related = latest.results.filter((n) => n.slug !== news.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": news.kind === "event" ? "Event" : "NewsArticle",
    ...(news.kind === "event"
      ? { name: news.title, startDate: news.event_start, endDate: news.event_end, location: news.location || undefined }
      : { headline: news.title, datePublished: news.published_at }),
    image: news.cover_image ?? undefined,
    description: news.summary || undefined,
    url: `${SITE_URL}/news-events/${news.slug}`,
  };

  return (
    <>
      <article className="section">
        <div className="container article">
          <p><SmartLink href="/news-events">← News &amp; events</SmartLink></p>
          <span className="badge">{news.kind}</span>
          <h1>{news.title}</h1>
          <p className="article-meta">
            {news.published_at && dateFormat.format(new Date(news.published_at))}
            {news.location && ` · ${news.location}`}
          </p>
          {news.cover_image && <SafeImage className="article-cover" src={news.cover_image} alt={news.cover_image_alt || news.title} loading="eager" />}
          {/* Sanitised by the CMS when saved. */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: news.body }} />
          {news.external_url && <p><SmartLink href={news.external_url} className="btn">Read more</SmartLink></p>}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </article>
      {related.length > 0 && (
        <section className="section section--grey">
          <div className="container">
            <h3>More news</h3>
            <div className="grid grid--3">
              {related.map((item) => (
                <SmartLink key={item.slug} href={`/news-events/${item.slug}`} className="card">
                  <div className="card-media"><SafeImage src={item.cover_image} alt={item.cover_image_alt || item.title} /></div>
                  <div className="card-body"><h4>{item.title}</h4></div>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
