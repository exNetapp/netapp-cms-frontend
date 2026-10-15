import type { Section } from "@/lib/types";

const IDS = ["one", "two", "three", "four", "five", "six"];

/** The animated "impact" band: a row of alumni logos, then the numbers. */
export default function Stats({ section }: { section: Section }) {
  const items: { value: string; label: string }[] = section.content.items ?? [];
  const logos = ((section.data as { logos?: string[] }).logos ?? []).filter(Boolean);
  if (!items.length) return null;
  return (
    <section className="black-bg">
      <div className="impact-sectiom impact-wraper">
        {logos.length > 0 && (
          <div>
            <div className="impact-logos-wrapper">
              {logos.map((src, i) => (
                <div key={i} className="impact-logo-item">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} loading="lazy" alt="" />
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="container">
          <div className="impact-grid impact-grid-details">
            {items.map((stat, i) => {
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
    </section>
  );
}
