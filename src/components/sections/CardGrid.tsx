import type { Section } from "@/lib/types";
import SafeImage from "../ui/SafeImage";
import SmartLink from "../ui/SmartLink";

export default function CardGrid({ section }: { section: Section }) {
  const cards = section.data.cards ?? [];
  const intro = (section.data as { intro?: string }).intro;
  return (
    <section className="section section--grey">
      <div className="container">
        {(section.heading || intro) && (
          <div className="section-intro">
            {section.heading && <h2>{section.heading}</h2>}
            {intro && <p>{intro}</p>}
          </div>
        )}
        <div className="grid grid--3">
          {cards.map((card, i) => {
            const inner = (
              <>
                {card.image && <div className="card-media"><SafeImage src={card.image} alt={card.title || ""} /></div>}
                <div className="card-body">
                  {card.title && <h4>{card.title}</h4>}
                  {card.text && <p>{card.text}</p>}
                </div>
              </>
            );
            return card.link ? (
              <SmartLink key={i} href={card.link} className="card">{inner}</SmartLink>
            ) : (
              <div key={i} className="card">{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
