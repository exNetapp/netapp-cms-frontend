import type { Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import FormRunner from "@/components/forms/FormRunner";

/** Apply Now page, same wrapper markup and classes as the original; the form itself is the CMS-backed FormRunner. */
export default function ApplyPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");
  const form = sections.find((s) => s.type === "application_form");
  const data = (form?.data ?? {}) as { intro?: string; success_message?: string };
  const others = sections.filter((s) => s !== hero && s !== form);
  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="apply-now" />}
      <div className="grey-bg4 section-space pt-0" id="signUpFormwrap">
        <section className="section-space pb-2">
          <div className="container">
            <h2 className="heading3 mb-5">{data.intro || form?.heading || "Apply now by filling the below details and a dedicated team will get in touch with you."}</h2>
          </div>
        </section>
        {form && (
          <section className="applyNow">
            <div className="container">
              <FormRunner schemaUrl="/api/forms/application" submitUrl="/api/forms/application"
                          successMessage={data.success_message} submitLabel="Submit" />
            </div>
          </section>
        )}
      </div>
      {others.map((s, i) => <SectionRenderer key={s.id} section={s} index={i + 2} isHome={false} pageSlug="apply-now" />)}
    </>
  );
}
