import type { Section } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

interface EcoCard { title: string; variant?: string; balls?: number; details?: string[]; tags?: string[] }

/** The three flip cards (Founders, Mentors, Partners) that unfold as you scroll. */
export default function EcosystemCards({ section }: { section: Section }) {
  const data = section.data as { eyebrow?: string; cards?: EcoCard[]; button_label?: string; button_url?: string };
  const cards = data.cards ?? [];
  return (
    <section className="black-bg">
      <div className="e-card-section pt-4" id="ABC">
        <div className="e-card-section-wrapper" data-scroll-sticky data-scroll data-scroll-target="#ABC">
          <div className="container">
            <div className="col-md-12 text-white pb-lg-5 pb-md-5 pb-sm-4 pb-2 mt-5 res-text-center">
              {data.eyebrow && <h3 className="sub-heading text-white">{data.eyebrow}</h3>}
              <h2 className="heading2 text-white">{section.heading}</h2>
            </div>
            <div className="ecosystem-wraper">
              {cards.map((card, i) => {
                const variant = card.variant || ["cc-3", "cc-1", "ee-2"][i % 3];
                return (
                  <div key={i} className={`ecosystem-card${variant === "ee-2" ? " ee-2" : ""}`}>
                    <div className={`e-card_front_side ${variant}`}>
                      <div className="e-card-balls_wrapper">
                        <div className="e-card_header ee-balls">
                          <div className="e-ball2"></div>
                          <div className="c-text-16"></div>
                        </div>
                        {(card.balls ?? 0) > 0 && (
                          <div className="e-card-balls">
                            {Array.from({ length: card.balls ?? 0 }).map((_, b) => <div key={b} className="e-card_ball"></div>)}
                          </div>
                        )}
                        {(card.details ?? []).map((text, d) => <p key={d} className="e-detail">{text}</p>)}
                        {(card.tags ?? []).length > 0 && (
                          <div className="e-card_tags">
                            {(card.tags ?? []).map((tag, t) => <div key={t} className="e-card_tag">{tag}</div>)}
                          </div>
                        )}
                      </div>
                      <div className="e-heading">{card.title}</div>
                    </div>
                    <div className={`e-card_backfside ${variant}`}></div>
                  </div>
                );
              })}
            </div>
            {data.button_label && data.button_url && (
              <div className="col-md-12 huge-gap text-center">
                <SmartLink id="button-1" className="button2" href={data.button_url}>
                  <span>{data.button_label} <i className="fa-solid fa-arrow-right"></i></span>
                </SmartLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
