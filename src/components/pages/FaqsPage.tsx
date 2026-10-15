import type { Faq, Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";

/** Splits the questions into three columns the way the original page does (4 / 3 / 3 for ten questions). */
function columns(items: Faq[]): Faq[][] {
  const first = Math.ceil(items.length / 3);
  const second = Math.ceil((items.length - first) / 2);
  return [items.slice(0, first), items.slice(first, first + second), items.slice(first + second)];
}

/**
 * FAQs page, same markup as the original: banner, then a three-column Bootstrap accordion.
 * The open/close behaviour comes from the original Bootstrap script (data-bs-* attributes), exactly as before.
 */
export default function FaqsPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const faq = sections.find((s) => s.type === "faq");
  const items: Faq[] = faq?.content.items ?? [];
  let n = 0;
  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="faqs" />}
      <section className="section-space faq">
        <div className="container">
          <div className="accordion accordion-flush" id="accordionFlushExample">
            <div className="row">
              {columns(items).map((col, c) => (
                <div className="col-md-4" key={c}>
                  {col.map((item) => {
                    const id = `flush-${++n}`;
                    return (
                      <div className="accordion-item" key={item.id}>
                        <h2 className="accordion-header" id={`${id}-heading`}>
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                  data-bs-target={`#${id}-body`} aria-expanded="false" aria-controls={`${id}-body`}>
                            {item.question}
                          </button>
                        </h2>
                        <div id={`${id}-body`} className="accordion-collapse collapse" aria-labelledby={`${id}-heading`}
                             data-bs-parent="#accordionFlushExample">
                          <div className="accordion-body" dangerouslySetInnerHTML={{ __html: item.answer }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
