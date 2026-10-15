import type { Section } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

interface Props { section: Section; index: number; pageSlug: string }

/** Splits a trailing "<p><a href>Label</a></p>" off the body so it can be drawn as the site's button. */
export function splitButton(html: string): { text: string; label: string; href: string } {
  const match = /<p>\s*<a href="([^"]+)"[^>]*>([^<]*)<\/a>\s*<\/p>\s*$/.exec(html || "");
  if (!match) return { text: html || "", label: "", href: "" };
  return { text: html.slice(0, match.index), label: match[2], href: match[1] };
}

/** Adds the site's paragraph spacing class to every <p>. */
const spaced = (html: string, cls: string) => html.replace(/<p>/g, `<p class="${cls}">`);

const isOnlyHeading = (html: string) => /^\s*<h2>[\s\S]*<\/h2>\s*$/.test(html);
const isOnlyParagraphs = (html: string) => /^\s*(<p>[\s\S]*?<\/p>\s*)+$/.test(html);

/**
 * A text block. The look is chosen from what the editor entered:
 *  - no heading, only an <h2>      -> big statement on a grey band (About: "We are on a mission...")
 *  - no heading, only paragraphs   -> centred introduction
 *  - heading + picture             -> half-width card (the page groups two of them side by side)
 *  - anything else                 -> plain heading + text
 */
export default function RichText({ section }: Props) {
  const body = ((section.data as { body?: string }).body ?? "");

  if (!section.heading && isOnlyHeading(body)) {
    const inner = body.replace(/^\s*<h2>|<\/h2>\s*$/g, "");
    return (
      <>
        <section className="section-space grey-bg pt-4" data-aos="fade-up" data-aos-duration="1000">
          <div className="container">
            <h2 className="about-huge-text" dangerouslySetInnerHTML={{ __html: inner }} />
          </div>
        </section>
        <section className="section-space grey-bg py-5" data-aos="fade-up" data-aos-duration="1000" />
      </>
    );
  }

  if (!section.heading && isOnlyParagraphs(body)) {
    return (
      <section className="py-5" data-aos="fade-up">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center" dangerouslySetInnerHTML={{ __html: spaced(body, "mt-4") }} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space" data-aos="fade-up" data-aos-duration="1000">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            {section.heading && <h2 className="heading2">{section.heading}</h2>}
            <div dangerouslySetInnerHTML={{ __html: body }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** One half-width card: picture, heading in capitals, text and an optional button. */
export function HalfCard({ section }: { section: Section }) {
  const { text, label, href } = splitButton((section.data as { body?: string }).body ?? "");
  return (
    <div className="col-lg-6 col-md-6 col-sm-12 col-12 mt-5" data-aos="fade-up" data-aos-duration="1000">
      <div className="col-12">
        {section.image && /* eslint-disable-next-line @next/next/no-img-element */ <img className="img-fluid" src={section.image} alt="" />}
        <div className="mt-4">
          <h2 className="about heading2">{section.heading.toUpperCase()}</h2>
          <div dangerouslySetInnerHTML={{ __html: spaced(text, "mt-3") }} />
          {label && (
            <SmartLink className="button" href={href}>
              {label.toUpperCase()}{" "}<i className="fa-solid fa-arrow-right" />
            </SmartLink>
          )}
        </div>
      </div>
    </div>
  );
}

export const isHalfCard = (s: Section) => s.type === "rich_text" && !!s.image && !!s.heading;
