import type { GalleryAlbum, GalleryImage, Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import LightboxInit from "./LightboxInit";
import IsotopeFilterInit from "./IsotopeFilterInit";

/** Gallery page — legacy-identical cohort-grouped grid with Fancybox lightbox + Isotope filter.
 *
 *  All images rendered at a fixed aspect-ratio height (legacy: ~260px on desktop)
 *  using object-fit:cover so portrait photos never stretch the row.
 */
export default function GalleryPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const gallerySection = sections.find((s) => s.type === "gallery");

  const albums: GalleryAlbum[] = gallerySection?.content.albums ?? [];
  // Only show albums that have images, sort by cohort number descending (highest first)
  const visible = albums
    .filter((a) => a.images.length > 0)
    .sort((a, b) => {
      const na = a.cohort?.number ?? 0;
      const nb = b.cohort?.number ?? 0;
      return nb - na;
    });

  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="gallery" />}

      {/* Inline style block: fixes all gallery images to same height — legacy match */}
      <style>{`
        .newsevents-images.gallery-lightbox {
          overflow: hidden;
          height: 260px;
          display: block;
        }
        .newsevents-images.gallery-lightbox img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        @media (max-width: 767px) {
          .newsevents-images.gallery-lightbox { height: 200px; }
        }
      `}</style>

      <section className="section-space">
        <div className="container">

          {/* Cohort filter dropdown */}
          {visible.length > 1 && (
            <div className="col-lg-4 col-md-4 col-sm-6 col-12 mb-4">
              <select className="form-select filters-newsevents mb-5" aria-label="Filter by cohort">
                <option value="*">View all</option>
                {visible.map((album) => {
                  const cls = albumClass(album);
                  return (
                    <option key={album.slug} value={`.${cls}`}>{album.title}</option>
                  );
                })}
              </select>
            </div>
          )}

          <div className="filter-grid">
            <div className="row" id="news-events">
              {visible.map((album) => {
                const cls = albumClass(album);
                return (
                  <div key={album.slug} className={`col-lg-12 col-md-12 col-sm-12 col-12 mb-4 ${cls}`}>
                    <h2 className="heading2"><span>{album.title}</span></h2>
                    <div className="thick-border mb-3"></div>
                    <div className="row mb-5">
                      {album.images.map((img: GalleryImage) => {
                        const src = img.variants["800"] ?? img.image;
                        return (
                          <div key={img.image} className="col-lg-4 col-md-4 col-sm-6 col-12 mb-4">
                            <div className="newsevents-images gallery-lightbox">
                              <a href={img.image}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img decoding="async" src={src} className="card-img-top" alt={img.alt_text || album.title} />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Fancybox for gallery lightbox + Isotope for cohort filter */}
      <LightboxInit selector=".gallery-lightbox a" />
      <IsotopeFilterInit />
    </>
  );
}

/** Produces the CSS class used by Isotope filter (e.g. "Cohort-14"). */
function albumClass(album: GalleryAlbum): string {
  if (album.cohort?.number) return `Cohort-${album.cohort.number}`;
  // Fallback: slugify the album title (e.g. "Cohort 14" → "Cohort-14")
  return album.title.replace(/\s+/g, "-").replace(/[^A-Za-z0-9-]/g, "");
}
