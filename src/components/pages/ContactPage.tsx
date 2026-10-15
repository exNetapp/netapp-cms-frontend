import type { Section } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import { getSiteSettings } from "@/lib/api";

const ICONS: Record<string, string> = {
  facebook: "fa-facebook-f", youtube: "fa-youtube", linkedin: "fa-linkedin-in", twitter: "fa-x-twitter", x: "fa-x-twitter", instagram: "fa-instagram",
};
const FALLBACK_MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6598564298706!2d77.70579257588747!3d12.993594114394112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11b6a07c5f1b%3A0x4a15661012f35448!2sNetApp%20India%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1726126803842!5m2!1sen!2sin";

/** Contact page, same markup as the original: banner, address and e-mail on the left, map on the right. */
export default async function ContactPage({ sections }: { sections: Section[] }) {
  const settings = await getSiteSettings();
  const hero = sections.find((s) => s.type === "hero");
  const text = sections.find((s) => s.type === "rich_text");
  const body = (text?.content?.body ?? (text?.data as { body?: string } | undefined)?.body ?? "") as string;
  const mailLine = body
    ? body.replace(/<\/?p[^>]*>/g, "").replace(/<a /g, '<a class="n-crimson" ')
    : settings?.contact_email
      ? `Get in touch with NetApp Excellerator team at <a class="n-crimson" href="mailto:${settings.contact_email}">${settings.contact_email}</a>`
      : "";
  const map = settings?.map_embed_url || FALLBACK_MAP;

  return (
    <>
      {hero && <SectionRenderer section={hero} index={0} isHome={false} pageSlug="contact-us" />}
      <div className="grey-bg4 section-space pt-0" id="signUpFormwrap">
        <section className="section-space pb-2">
          <div className="container">
            <h2 className="heading3 mb-5">{text?.heading || "Contact Us"}</h2>
            <div className="row">
              <div className="col-lg-6 col-md-6">
                {settings?.full_address && (
                  <div className="contactwrap py-4 border-b">
                    <div><div className="icon-area n-dark-violet"><i className="fa-solid fa-location-dot px-2"></i></div></div>
                    <div>{settings.full_address}</div>
                  </div>
                )}
                {mailLine && (
                  <div className="contactwrap py-4 border-b">
                    <div><div className="icon-area n-dark-violet"><i className="fa-solid fa-envelope px-2"></i></div></div>
                    <div dangerouslySetInnerHTML={{ __html: mailLine }} />
                  </div>
                )}
                {settings && settings.social_links.length > 0 && (
                  <div className="py-4">
                    <div className="social-icon">
                      <ul>
                        {settings.social_links.map((link) => (
                          <li key={link.platform}>
                            <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.platform}>
                              <i className={`fa-brands ${ICONS[link.platform] ?? "fa-link"}`}></i>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="map">
                  <iframe className="map-res" title="NetApp Bangalore campus map" src={map} style={{ border: 0 }}
                          allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
