import type { Section, Startup } from "@/lib/types";
import SectionRenderer from "@/components/sections";

/**
 * ExcellerateHER page — legacy-identical layout:
 *  1. Banner (hero)
 *  2. Intro text (left 7-cols) + vertical CSS-animated logo slider (right 5-cols)
 *  3. Program objectives — 3 coloured block-cards (first card_grid section)
 *  4. Benefits + selection criteria — 2-col icon rows (remaining card_grid sections)
 *  5. Any other section types via SectionRenderer
 *
 * The vertical slider is pure CSS (vertical-slide-track / vertical-slide-track2)
 * — no JS needed; logos come from the startup_grid section (is_excellerate_her=true).
 *
 * Benefits/criteria legacy layout:
 *   section.mb-5.mt-5 > container > row >
 *     col-md-12 (heading) +
 *     [pairs of col-md-6 > row > col-lg-3.col-4 (icon img) + col-md-9 (text)]
 */
export default function HerPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const richText = sections.find((s) => s.type === "rich_text");
  const startupGrid = sections.find((s) => s.type === "startup_grid");

  // All card_grid sections: first = program objectives (coloured block-cards),
  // rest = benefits + selection criteria (icon-row pairs)
  const allCardGrids = sections.filter((s) => s.type === "card_grid");
  const cardGrid = allCardGrids[0] ?? null;          // program objectives
  const iconCardGrids = allCardGrids.slice(1);       // benefits + criteria

  // HER startup logos for vertical slider
  const herStartups: Startup[] = (startupGrid?.content.items ?? []).filter(
    (s: Startup) => s.is_excellerate_her && s.logo
  );
  // Split into two columns for the two vslide-wraper tracks
  const half = Math.ceil(herStartups.length / 2);
  const col1 = herStartups.slice(0, half);
  const col2 = herStartups.slice(half);

  // Card grid items for program objectives (bg colors cycle: bg-blue, bg-yellow, bg-megenta)
  const objCards = (cardGrid?.data?.cards ?? []) as { title?: string; text?: string; image?: string }[];
  const OBJ_COLORS = [
    { bg: "bg-blue", text: "text-white" },
    { bg: "bg-yellow", text: "text-black" },
    { bg: "bg-megenta", text: "text-white" },
  ];

  // Rich-text intro paragraph
  const intro = (richText?.content?.body ?? "") as string;

  // Remaining non-card_grid sections (e.g. CTA, links) to render generically
  const others = sections.filter(
    (s) =>
      s !== hero &&
      s !== richText &&
      s !== startupGrid &&
      s.type !== "card_grid"
  );

  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="excellerateher" />}

      {/* ── Intro + vertical logo slider ── */}
      <section className="section-space">
        <div className="container">
          <div className="col-md-12">
            <div className="d-md-flex d-flex flex-wrap align-items-center">

              {/* Left: intro text */}
              <div className="col-lg-7 col-md-6 col-sm-12 col-12">
                {intro ? (
                  <div dangerouslySetInnerHTML={{ __html: intro }} />
                ) : (
                  <p>
                    NetApp ExcellerateHER is empowering women-led startups to reach new heights in
                    the tech world. By offering a tailored support system, we aim to address the
                    unique challenges they face and nurture their growth in this ecosystem.
                  </p>
                )}
              </div>

              {/* Right: vertical CSS logo ticker */}
              {herStartups.length > 0 && (
                <div className="col-lg-5 col-md-6 col-sm-12 col-12">
                  <div className="slider2-wraper">
                    <div className="verticle-slider">
                      {/* Column 1 */}
                      <div className="vslide-wraper">
                        {col1.map((s) => (
                          <div key={s.slug} className="vertical-slide-track">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={s.logo!} alt={s.name} />
                          </div>
                        ))}
                      </div>
                      {/* Column 2 */}
                      <div className="vslide-wraper">
                        {col2.map((s) => (
                          <div key={s.slug} className="vertical-slide-track2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={s.logo!} alt={s.name} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* ── Program objectives — 3 coloured block-cards ── */}
      {objCards.length > 0 && (
        <section className="mt-2">
          <div className="container">
            <div className="row mb-3 mb-sm-3 mb-md-4 mb-lg-5">
              <div className="col-md-12">
                <h2 className="heading2">{cardGrid?.heading || "Program objectives"}</h2>
              </div>
            </div>
          </div>
          <div className="container-fluid">
            <div className="row mb-3 mb-sm-3 mb-md-4 mb-lg-4">
              {objCards.slice(0, 3).map((card, i) => {
                const { bg, text } = OBJ_COLORS[i % OBJ_COLORS.length];
                return (
                  <div key={i} className="col-md-4 mb-4">
                    <div className={`col-12 ${bg} block-card`}>
                      {card.image && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img className="img-fluid" src={card.image} alt="" />
                      )}
                      <div className="py-4 px-lg-4 px-md-3 px-sm-4 px-3">
                        {card.title && (
                          <h2 className={`about heading2 ${text}`}
                              dangerouslySetInnerHTML={{ __html: card.title }} />
                        )}
                        {card.text && (
                          <p className={`mt-3 ${text}`}>{card.text}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Benefits + Selection Criteria — 2-col icon rows (legacy exact match) ── */}
      {iconCardGrids.map((section) => {
        const cards = (section.data?.cards ?? []) as { title?: string; text?: string; image?: string }[];
        return (
          <section key={section.id} className="mb-5 mt-5">
            <div className="container">
              <div className="row">
                <div className="col-md-12 mb-2 mb-sm-2 mb-md-4 mb-lg-4">
                  <h2 className="heading2">{section.heading}</h2>
                </div>
                {cards.map((card, i) => (
                  <div key={i} className="col-md-6 col-sm-12 col-12">
                    <div className="row">
                      <div className="col-lg-3 col-md-3 col-sm-3 col-4 mb-2 mb-sm-2 mb-md-4 mb-lg-5">
                        {card.image && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img className="img-fluid" src={card.image} alt="" />
                        )}
                      </div>
                      <div className="col-md-9 mb-2 mb-sm-2 mb-md-4 mb-lg-5">
                        {card.title && <h4 className="mb-2">{card.title}</h4>}
                        {card.text && <p>{card.text}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* ── Any remaining sections (CTA, links, etc.) ── */}
      {others.map((s, i) => (
        <SectionRenderer key={s.id} section={s} index={i + 2} isHome={false} pageSlug="excellerateher" />
      ))}
    </>
  );
}
