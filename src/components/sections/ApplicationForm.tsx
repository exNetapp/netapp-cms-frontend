import type { Section } from "@/lib/types";
import FormRunner from "../forms/FormRunner";

export default function ApplicationForm({ section }: { section: Section }) {
  const data = section.data as { intro?: string; success_message?: string };
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        {section.heading && <h2>{section.heading}</h2>}
        {data.intro && <p className="section-intro">{data.intro}</p>}
        <FormRunner schemaUrl="/api/forms/application" submitUrl="/api/forms/application"
                    successMessage={data.success_message} submitLabel="Submit application" />
      </div>
    </section>
  );
}
