import type { Section } from "@/lib/types";

/** "Stuck on an innovative tech concept..." - centred heading and paragraphs. */
export default function HomeIntro({ section }: { section: Section }) {
  const body = (section.data as { body?: string }).body ?? "";
  return (
    <section className="section-space">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            {section.heading && <h3 className="heading3">{section.heading}</h3>}
            <div dangerouslySetInnerHTML={{ __html: body.replace(/<p>/g, '<p class="mt-4">') }} />
          </div>
        </div>
      </div>
    </section>
  );
}
