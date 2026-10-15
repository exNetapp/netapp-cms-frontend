import type { Faq as FaqItem, Section } from "@/lib/types";

export default function Faq({ section }: { section: Section }) {
  const items: FaqItem[] = section.content.items ?? [];
  const intro = (section.data as { intro?: string }).intro;
  return (
    <section className="section">
      <div className="container faq" style={{ maxWidth: 900 }}>
        {section.heading && <h2>{section.heading}</h2>}
        {intro && <p className="section-intro">{intro}</p>}
        {items.map((item) => (
          <details key={item.id}>
            <summary>{item.question}</summary>
            <div className="answer prose" dangerouslySetInnerHTML={{ __html: item.answer }} />
          </details>
        ))}
      </div>
    </section>
  );
}
