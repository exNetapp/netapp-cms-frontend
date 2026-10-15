import type { MapCountry, Section } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

/** World map with a pin per country; each pin opens a panel of that country's startup logos. */
export default function PortfolioMap({ section }: { section: Section }) {
  const countries: MapCountry[] = section.content.countries ?? [];
  const data = section.data as { intro?: string; button_label?: string; button_url?: string };
  if (!countries.length) return null;
  return (
    <section className="section-space blackgrey-bg">
      <div id="reviewsSection" className="section is-reviews">
        <div className="container-fluid">
          <div className="row mb-5">
            <div className="col-md-12 text-center">
              {data.intro && <h3 className="sub-heading">{data.intro}</h3>}
              <h2 className="heading2">{section.heading}</h2>
            </div>
          </div>
          <div className="portfolio-location-wrap">
            <div className="portfolio-location">
              <div className="portfolio-location-base">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/images/location-img.png" height={508} alt="" className="portfolio-location-img" />
                {countries.map((c, i) => (
                  <div key={c.name} className={`map-pin_wrapper ${c.map_class}`} id={`b${i + 1}`} data-toggle="tooltip"
                       title={c.name} data-modal-target={`#modal${i + 1}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/assets/images/brand-logo-icon/location-pin.png" loading="lazy" alt="" className={`map-pin_logo${c.name === "Israel" ? " is-border" : ""}`} />
                  </div>
                ))}
              </div>
            </div>
            {countries.map((c, i) => (
              <div key={c.name} className={`custom-modal custom-modal-display${c.logos.length > 12 ? " scrollbar" : ""}`} id={`modal${i + 1}`}>
                <div className="custom-modal-content">
                  <div className="custom-modal-header d-flex justify-content-between">
                    <h3 className="fs-5 mb-0">{c.name}</h3>
                    <a className="c-btn-close" data-modal-close={`#modal${i + 1}`}><i className="fa-solid fa-xmark"></i></a>
                  </div>
                  <div className="portfolio-list">
                    {c.logos.map((l, j) => (
                      <div key={j} className="portfolio-item">
                        <div className="portfolio-icon">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {l.logo && <img src={l.logo} loading="lazy" alt={l.name} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {data.button_label && data.button_url && (
              <div className="text-center mt-5">
                <SmartLink id="button-1" className="button" href={data.button_url}><span>{data.button_label}{" "}<i className="fa-solid fa-arrow-right"></i></span></SmartLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
