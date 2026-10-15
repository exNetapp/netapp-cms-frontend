import type { Offering, Section } from "@/lib/types";
import SafeImage from "../ui/SafeImage";
import SmartLink from "../ui/SmartLink";

export default function Offerings({ section }: { section: Section }) {
  const items: Offering[] = section.content.items ?? [];
  return (
    <section className="section">
      <div className="container" style={{ display: "grid", gap: "4rem" }}>
        {section.heading && <h2>{section.heading}</h2>}
        {items.map((item, i) => (
          <div key={item.title} className={`split${i % 2 === 1 ? " split--flip" : ""}`}>
            <div>
              <h3>{item.title}</h3>
              {item.subtitle && <h4>{item.subtitle}</h4>}
              <p>{item.description}</p>
              {item.cta_label && item.cta_url && <SmartLink href={item.cta_url} className="btn">{item.cta_label}</SmartLink>}
            </div>
            <SafeImage src={item.image} alt={item.title} />
          </div>
        ))}
      </div>
    </section>
  );
}
