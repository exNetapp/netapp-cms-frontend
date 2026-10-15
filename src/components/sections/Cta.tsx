import type { Section } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

export default function Cta({ section }: { section: Section }) {
  const data = section.data as { text?: string; button_label?: string; button_url?: string };
  const heading = section.heading || "Looking for a platform to grow your business?";
  return (
    <section className="section-space pitch">
      <div className="container">
        <div className="col-md-12 text-center">
          <div className="huge-heading">{heading}</div>
          <div className="col-md-12 huge-gap">
            {data.button_label && data.button_url && (
              <SmartLink id="button-1" className="button2" href={data.button_url}><span>{data.button_label}{" "}<i className="fa-solid fa-arrow-right"></i></span></SmartLink>
            )}
          </div>
          {data.text && <p className="text-white">{data.text}</p>}
        </div>
      </div>
    </section>
  );
}
