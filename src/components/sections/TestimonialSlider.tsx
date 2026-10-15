import { splitRole } from "@/lib/legacy";
import type { Section, Testimonial } from "@/lib/types";

/** Carousel of alumni quotes and videos (the page script turns this list into a slider). */
export default function TestimonialSlider({ section }: { section: Section }) {
  const items: Testimonial[] = section.content.items ?? [];
  const data = section.data as { intro?: string };
  if (!items.length) return null;
  return (
    <section className="section-space pt-0 testimonial-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-12 text-center">
            {data.intro && <h3 className="sub-heading">{data.intro}</h3>}
            <h2 className="heading2">{section.heading}</h2>
          </div>
        </div>
      </div>
      <div className="testimonial-wraper">
        <div className="testimonial owl-carousel owl-theme">
          {items.map((t, i) => {
            const lines = [...splitRole(t.person_role), ...(t.company ? [] : [])];
            const alt = `${t.person_name} ${t.company}`.trim();
            return (
              <div key={i} className="testimonial-list">
                <div className="testi-wraper ">
                  {t.video_file ? (
                    <div className="testi-video-wraper">
                      <video controls autoPlay muted>
                        <source src={t.video_file} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  ) : (
                    <div>
                      <h4><b>{t.person_name}</b></h4>
                      <p>{t.quote}</p>
                    </div>
                  )}
                  <div className="testi-footer b-content">
                    <div className="avtar-wraper">
                      <div className="avtar-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {t.photo && <img src={t.photo} alt={alt} />}
                      </div>
                      <div className="test-brand">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <div>{t.company_logo && <img src={t.company_logo} alt={alt} />}</div>
                      </div>
                    </div>
                    <div>{lines.map((line, k) => <h6 key={k}>{line}</h6>)}</div>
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
