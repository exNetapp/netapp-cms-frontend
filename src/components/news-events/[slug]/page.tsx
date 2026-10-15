import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
      {/* Legacy article layout: section-space wrapper, single-hero-img, dateail-wrap body */}
      <section className="section-space">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">

              <h2 className="heading2">{news.title}</h2>

              {news.summary && <p>{news.summary}</p>}

              {news.cover_image && (
                <div className="single-hero-img mb-4">
                  <div className="image-holder">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={news.cover_image} alt={news.cover_image_alt || news.title} />
                  </div>
                </div>
              )}

              <div className="dateail-wrap">
                {/* Body from CMS — sanitised at save time */}
                <div dangerouslySetInnerHTML={{ __html: news.body }} />

                {news.external_url && (
                  <p>
                    <a href={news.external_url} target="_blank" rel="noopener noreferrer" className="button">
                      Read original article <i className="fa-solid fa-arrow-up-right-from-square ms-1"></i>
                    </a>
                  </p>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="section-space grey-bg4">
          <div className="container">
            <h2 className="heading2 mb-5"><span>More</span> <span>News</span></h2>
            <div className="row">
              {related.map((item) => (
                <div key={item.slug} className="col-lg-4 col-md-4 col-sm-6 col-12 mb-4">
                  <div className="newsevents-images">
                    <a href={`/news-events/${item.slug}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        decoding="async"
                        src={item.cover_image ?? "/assets/images/news-placeholder.jpg"}
                        className="card-img-top"
                        alt={item.cover_image_alt || item.title}
                      />
                    </a>
                    <div className="news-overlay-text">
                      <div>
                        <p className="card-text">{item.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
