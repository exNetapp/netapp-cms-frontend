import type { Person, Section } from "@/lib/types";
import { splitRole } from "@/lib/legacy";

/** Core team cards, same markup as the original About page. */
export default function TeamGrid({ section }: { section: Section }) {
  const people: Person[] = section.content.items ?? [];
  if (!people.length) return null;
  return (
    <section className="section-space" data-aos="fade-up" data-aos-duration="1000" id="teams">
      <div className="container">
        <div className="row mb-3">
          <div className="col-md-12">{section.heading && <h2 className="heading2">{section.heading}</h2>}</div>
        </div>
        <div className="row">
          {people.map((person) => {
            const [first, rest] = splitRole(person.role || "");
            return (
              <div className="col-md-3 col-sm-6 col-6" key={`${person.person_type}-${person.name}`}>
                <div className="box-wraper mb-3">
                  <div className="box-t">
                    <div className="purple-bg image-holder">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {person.photo && <img src={person.photo} alt={person.name} />}
                    </div>
                    {person.linkedin_url && (
                      <div className="linkdin-icon">
                        <a href={person.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>
                          <i className="fa-brands fa-linkedin-in" />
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="t-title">{person.name}</div>
                  <div className="t-sub-title">
                    {first && (rest || person.company) && !first.endsWith(",") ? `${first},` : first}
                    {(rest || person.company) && <div>{rest || person.company}</div>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
