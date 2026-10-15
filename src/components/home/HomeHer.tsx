import type { Section, Startup } from "@/lib/types";
import SmartLink from "../ui/SmartLink";
import MarqueeInit from "./MarqueeInit";

/** NetApp Excellerate HER: heading, text, two rows of sliding logos and the button. */
export default function HomeHer({ text, grid }: { text: Section; grid?: Section }) {
  const body = ((text.data as { body?: string }).body) ?? "";
  const link = /<a href="([^"]+)"[^>]*>([^<]*)<\/a>/.exec(body);
  const paragraphs = body.replace(/<p>\s*<a [\s\S]*?<\/a>\s*<\/p>/g, "");
  const items: Startup[] = ((grid?.content.items as Startup[]) ?? []).filter((s) => s.logo);
  const half = Math.ceil(items.length / 2);
  const rows: [string, Startup[]][] = [["marquee-carousel", items.slice(0, half)], ["reverse-marquee-carousel", items.slice(half)]];
  return (
    <section className="section-space">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-12 text-center">
            <h3 className="sub-heading">NetApp Excellerate<span><b>HER</b></span></h3>
            <h2 className="heading2">{text.heading}</h2>
            <div dangerouslySetInnerHTML={{ __html: paragraphs.replace(/<p>/g, '<p class="mt-4">') }} />
          </div>
        </div>
      </div>
      <MarqueeInit />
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
      {link && (
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <div className="mt-5">
                <SmartLink className="button" href={link[1]}>{link[2].toUpperCase()}{" "}<i className="fa-solid fa-arrow-right"></i></SmartLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
