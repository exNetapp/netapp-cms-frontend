import type { GalleryAlbum, Offering, Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import OfferingsGalleryInit from "./OfferingsGalleryInit";

const COLORS = ["n-crimson", "n-dark-violet", "n-gold", "n-violet"];

/** "Business Mentorship" -> two lines, like the original title (first word, then the rest). */
function twoLines(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  return words.length < 2 ? [title, ""] : [words[0], words.slice(1).join(" ")];
}

/** Program Offerings page, same zig-zag markup as the original. */
export default function ProgramOfferingsPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const offerings = sections.find((s) => s.type === "offerings");
  const cta = sections.find((s) => s.type === "cta");
  const gallery = sections.find((s) => s.type === "gallery");
  const items: Offering[] = offerings?.content.items ?? [];
  const ctaData = (cta?.data ?? {}) as { button_label?: string; button_url?: string };
  const album: GalleryAlbum | undefined = (gallery?.content.albums ?? []).find((a: GalleryAlbum) => a.images.length > 0);
  const limit = Number((gallery?.data as { limit?: number } | undefined)?.limit) || 17;
  const photos = (album?.images ?? []).slice(0, limit);
  const intro = (gallery?.data as { intro?: string } | undefined)?.intro;

  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="program-offerings" />}

      <section className="section-space">
        <div className="container">
          {items.map((item, i) => {
            const flip = i % 2 === 1;
            const [a, b] = twoLines(item.title);
            const title = (
              <div className={`col-lg-6 col-md-6 col-sm-12 d-flex flex-wrap align-content-center${flip ? " order-sm-1 order-md-0 order-lg-0 order-1" : ""}`}
                   data-aos="fade-up" data-aos-duration="500">
                <div className="ps-lg-5 ps-md-4 ps-sm-0 ps-0">
                  <div className="programmeOffering-title">
                    <h2 className={COLORS[i % COLORS.length]}><span>{a}</span><span>{b}</span></h2>
                  </div>
                </div>
              </div>
            );
            const text = (
              <div className={`col-lg-6 col-md-6 col-sm-12 d-flex flex-wrap align-content-center${flip ? " order-sm-2 order-md-0 order-lg-0 order-2" : ""}`}
                   data-aos="fade-up" data-aos-duration="1000">
                <div className="ps-lg-5 ps-md-4 ps-sm-0 ps-0">
                  {item.image && (
                    <div className="mb-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.title} title={item.title} />
                    </div>
                  )}
                  <p>{item.description}</p>
                </div>
              </div>
            );
            return (
              <div key={item.title}>
                <div className="d-flex justify-content-center align-self-start mb-5">
                  <div className="col-lg-10 col-md-10 col-sm-12">
                    <div className="row">{flip ? <>{text}{title}</> : <>{title}{text}</>}</div>
                  </div>
                </div>
                {i < items.length - 1 && (
                  <div className="p-offering-arrow-wrap" data-aos="fade-down" data-aos-easing="linear" data-aos-duration="1500">
                    <div className={flip ? "p-offering-arrow-left" : "p-offering-arrow-right"}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/assets/images/arrow-${flip ? "left" : "right"}.png`} alt="" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {ctaData.button_label && ctaData.button_url && (
        <section>
          <div className="black-bg py-4">
            <div className="container text-center">
              <a href={ctaData.button_url} className="text-white text-uppercase">{ctaData.button_label} <i className="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="section-space">
          <div className="container">
            <div className="row mb-5">
              <div className="col-md-12 text-center">
                <h2 className="heading2">{gallery?.heading}</h2>
                {intro && <p className="mt-4">{intro}</p>}
              </div>
            </div>
          </div>
          <div className="container-fluid">
            <div className="programmeOfferingGallery owl-carousel owl-theme">
              {photos.map((p) => (
                <div className="programmeOfferingGallery-list" key={p.image}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.variants["800"] ?? p.image} className="d-block w-100" alt={p.alt_text || "..."} />
                </div>
              ))}
            </div>
            <div className="col-md-12 huge-gap text-center">
              <a id="button-1" className="button" href="/gallery"><span>View All <i className="fa-solid fa-arrow-right"></i></span></a>
            </div>
          </div>
          <OfferingsGalleryInit />
        </section>
      )}
    </>
  );
}
