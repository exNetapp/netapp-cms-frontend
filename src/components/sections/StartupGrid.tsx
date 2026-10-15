import type { Section, Startup } from "@/lib/types";
import SmartLink from "../ui/SmartLink";
import StartupDirectory from "./StartupDirectory";

/** Two rows of logos that scroll sideways forever (the "ExcellerateHER" strip). */
function Marquee({ section }: { section: Section }) {
  const data = section.data as { button_label?: string; button_url?: string };
  const items: Startup[] = (section.content.items ?? []).filter((s: Startup) => s.logo);
  if (!items.length) return null;
  const half = Math.ceil(items.length / 2);
  const rows: [string, Startup[]][] = [["marquee-carousel", items.slice(0, half)], ["reverse-marquee-carousel", items.slice(half)]];
  return (
    <section className="section-space pt-0 pb-0">
      <div className="marquee-wrap">
        {rows.map(([cls, list]) => (
          <div key={cls} className={cls} data-speed="10000">
            <div className="swiper-wrapper">
              {list.map((s) => (
                <div key={s.slug} className="swiper-slide">
                  <div className="slide">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.logo ?? ""} alt={s.name} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {data.button_label && data.button_url && (
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <div className="mt-5 pb-5"><SmartLink href={data.button_url} className="button">{data.button_label}&nbsp; <i className="fa-solid fa-arrow-right"></i></SmartLink></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function StartupGrid({ section }: { section: Section }) {
  const variant = (section.data as { variant?: string }).variant;
  return variant === "marquee" ? <Marquee section={section} /> : <StartupDirectory section={section} />;
}
