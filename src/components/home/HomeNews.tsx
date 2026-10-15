import type { NewsItem, Section } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

/** "News & Events" block of the home page: a grid of picture cards and a View More button. */
export default function HomeNews({ section }: { section: Section }) {
  const items: NewsItem[] = section.content.items ?? [];
  if (!items.length) return null;
  return (
    <section className="section-space pb-0">
      <div className="container-fluid">
        <div className="row mb-5">
          <div className="col-md-12 text-center">
            <h3 className="sub-heading"></h3>
            <h2 className="heading2">{section.heading}</h2>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="row">
              {items.map((item) => (
                <div className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4" key={item.slug}>
                  <div className="newsevents-images">
                    <a href={`/news-events/${item.slug}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {item.cover_image && <img decoding="async" src={item.cover_image} className="card-img-top" alt="..." />}
                    </a>
                    <div className="news-overlay-text">
                      <div className="">
                        <p className="card-text">{item.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="text-center mt-5">
                <SmartLink className="button" href="/news-events" id="button-1">
                  <span>View More <i className="fa-solid fa-arrow-right"></i></span>
                </SmartLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
