import type { NewsItem, Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import IsotopeFilterInit from "./IsotopeFilterInit";

/** News & Events list page — legacy-identical markup with year filter + grouped cards. */
export default function NewsEventsPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const newsList = sections.find((s) => s.type === "news_list");

  const items: NewsItem[] = newsList?.content.items ?? [];
  const years: number[] = newsList?.content.years ?? [];

  // Build year → items map, preserving original DESC order per year
  const grouped = new Map<number, NewsItem[]>();
  for (const item of items) {
    const y = item.year ?? 0;
    if (!grouped.has(y)) grouped.set(y, []);
    grouped.get(y)!.push(item);
  }
  // Sort years descending
  const sortedYears = [...grouped.keys()].sort((a, b) => b - a);

  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="news-events" />}

      <section className="section-space">
        <div className="container">

          {/* Year filter dropdown — values match the CSS class (.2025 etc.) added to each group row */}
          {years.length > 1 && (
            <div className="col-lg-4 col-md-4 col-sm-6 col-12 mb-4">
              <select className="form-select filters-newsevents mb-5" aria-label="Filter by year">
                <option value="*">View all</option>
                {sortedYears.filter((y) => y > 0).map((y) => (
                  <option key={y} value={`.y${y}`}>{y}</option>
                ))}
              </select>
            </div>
          )}

          <div className="filter-grid">
            <div className="row" id="news-events">
              {sortedYears.map((y) => {
                const group = grouped.get(y) ?? [];
                const label = y > 0 ? String(y) : "Other";
                return (
                  <div key={y} className={`col-lg-12 col-md-12 col-sm-12 col-12 mb-4 y${label}`}>
                    <h2 className="heading2">
                      <span>{label}</span> <span className="thick-border"></span>
                    </h2>
                    <div className="row mb-5">
                      {group.map((item) => (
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
                );
              })}
            </div>
          </div>

        </div>
      </section>

      <IsotopeFilterInit />
    </>
  );
}
