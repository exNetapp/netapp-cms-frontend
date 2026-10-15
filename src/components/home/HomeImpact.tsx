import type { Section } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

const IDS = ["one", "two", "three", "four", "five", "six"];
const LOGOS = ["coralogix.png", "firefly.png", "nema_ai.png", "zluri.png", "MyelinFoundry.png", "squadcast.png", "brainSight.png", "LivNSense.png", "shardsecure.png", "chaosgenius.png"];

/** The three ecosystem cards. The card names, number of dots and tags are part of the design; the sentences come from the CMS. */
const CARDS = [
  { title: "Founders", variant: "cc-3", take: 1, balls: 32, tags: [] as string[] },
  { title: "Mentors", variant: "cc-1", take: 2, balls: 0, tags: ["LEADERSHIP", "CULTURE", "GROWTH"] },
  { title: "Partners", variant: "ee-2", take: 2, balls: 0, tags: [] as string[] },
];

function bulletsOf(html: string): { items: string[]; label: string; href: string } {
  const items = Array.from(html.matchAll(/<li>([\s\S]*?)<\/li>/g)).map((m) => m[1].replace(/<[^>]+>/g, "").trim());
  const link = /<a href="([^"]+)"[^>]*>([^<]*)<\/a>/.exec(html);
  return { items, label: link?.[2] ?? "Read More", href: link?.[1] ?? "/ecosystem" };
}

/**
 * The black block of the home page: alumni logos, the five numbers, and the Founders / Mentors / Partners cards.
 * `stats` is the CMS "stats" section, `ecosystem` the "Excellerator Ecosystem" text section that precedes it.
 */
export default function HomeImpact({ stats, ecosystem }: { stats: Section; ecosystem?: Section }) {
  const numbers: { value: string; label: string }[] = stats.content.items ?? [];
  const { items, label, href } = bulletsOf(((ecosystem?.data as { body?: string })?.body) ?? "");
  let cursor = 0;
  const cards = CARDS.map((card, i) => {
    const take = i === CARDS.length - 1 ? Math.max(items.length - cursor, 0) : card.take;
    const details = items.slice(cursor, cursor + take);
    cursor += take;
    return { ...card, details };
  });
  const [first, ...rest] = (ecosystem?.heading || "Excellerator Ecosystem").split(" ");

  return (
    <section className="black-bg">
      <div className="impact-sectiom impact-wraper">
        <div>
          <div className="impact-logos-wrapper">
            {LOGOS.map((file) => (
              <div className="impact-logo-item" key={file}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" loading="lazy" src={`/assets/images/brand-logo-icon/${file}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="container">
          <div className="impact-grid impact-grid-details">
            {numbers.map((stat, i) => {
              const large = i === 2;
              return (
                <div key={i} id={`impact-grid-details-${IDS[i] ?? i}`} className={`statement--wrapper${large ? " large" : ""}`}>
                  <div className="huge-number">{stat.value}</div>
                  {large ? (
                    <>
                      <div className="base-margin-top">
                        <div className="dot-wrapper">
                          <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
                        </div>
                      </div>
                      <div className="animated-dot main-color animated"></div>
                    </>
                  ) : (
                    <div className="impact-label">{stat.label}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="e-card-section pt-4" id="ABC">
        <div className="e-card-section-wrapper" data-scroll="" data-scroll-sticky="" data-scroll-target="#ABC">
          <div className="container">
            <div className="col-md-12 text-white pb-lg-5 pb-md-5 pb-sm-4 pb-2 mt-5 res-text-center">
              <h3 className="sub-heading text-white">{first}</h3>
              <h2 className="heading2 text-white">{rest.join(" ")}</h2>
            </div>
            <div className="ecosystem-wraper">
              {cards.map((card) => (
                <div key={card.title} className={`ecosystem-card${card.variant === "ee-2" ? " ee-2" : ""}`} id="">
                  <div className={`e-card_front_side ${card.variant}`}>
                    <div className="e-card-balls_wrapper">
                      <div className="e-card_header ee-balls">
                        <div className="e-ball2"></div>
                        <div className="c-text-16"></div>
                      </div>
                      {card.balls > 0 && (
                        <div className="e-card-balls">
                          {Array.from({ length: card.balls }).map((_, b) => <div key={b} className="e-card_ball"></div>)}
                        </div>
                      )}
                      {card.details.map((text, d) => <p key={d} className="e-detail">{text}</p>)}
                      {card.tags.length > 0 && (
                        <div className="e-card_tags">
                          {card.tags.map((tag) => <div key={tag} className="e-card_tag">{tag}</div>)}
                        </div>
                      )}
                    </div>
                    <div className="e-heading">{card.title}</div>
                  </div>
                  <div className={`e-card_backfside ${card.variant}`}></div>
                </div>
              ))}
            </div>
            <div className="col-md-12 huge-gap text-center">
              <SmartLink className="button2" href={href} id="button-1">
                <span>{label} <i className="fa-solid fa-arrow-right"></i></span>
              </SmartLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
