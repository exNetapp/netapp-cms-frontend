import type { Section } from "@/lib/types";
import { BANNER_CLASS, splitHeading } from "@/lib/legacy";
import SmartLink from "../ui/SmartLink";

interface Props { section: Section; isHome: boolean; pageSlug: string }

export default function Hero({ section, isHome, pageSlug }: Props) {
  const data = section.data as { subheading?: string; highlight?: string; cta_label?: string; cta_url?: string };
  const [lead, accent] = splitHeading(section.heading, data.highlight);

  // The Ecosystem page opens with a plain black heading instead of a picture banner.
  if (pageSlug === "ecosystem") {
    return (
      <section className="section-space huge-mt black-bg">
        <div className="container">
          <div className="col-md-12 text-white res-text-center">
            <h1 className="innerpage-main-heading text-white">{section.heading}</h1>
            {data.subheading && <p className="text-white">{data.subheading}</p>}
          </div>
        </div>
      </section>
    );
  }

  const className = BANNER_CLASS[pageSlug] ?? "banner-wraper-about";
  const style = section.image ? { backgroundImage: `url("${section.image}")` } : undefined;
  const headingClass = isHome ? "banner-heading" : pageSlug === "program-offerings" || pageSlug === "faqs" || pageSlug === "contact-us" || pageSlug === "apply-now"
    ? "banner-heading mt-5" : "banner-heading mt-lg-5 mt-sm-4 mt-1";

  const heading = (
    <h1 className={headingClass}>
      {lead}
      {accent && (<>{isHome ? " " : <br />}<span>{accent}</span></>)}
    </h1>
  );

  return (
    <section className={className} style={style}>
      <div className="container-fluid">
        <div className="banner">
          <div className="row">
            {isHome ? (
              <>
                <div className="col-lg-8 col-md-8 col-sm-9 col-12">
                  <div>
                    {heading}
                    {data.subheading && <h4 className="h-sub-heading">{data.subheading}</h4>}
                  </div>
                </div>
                <div className="col-md-4"></div>
              </>
            ) : (
              <div className="col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                <div>
                  {heading}
                  {data.subheading && <h4 className="h-sub-heading">{data.subheading}</h4>}
                  {data.cta_label && data.cta_url && (
                    <SmartLink href={data.cta_url} className="button">{data.cta_label}</SmartLink>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
