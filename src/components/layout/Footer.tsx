import type { NavItem, SiteSettings } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

const ICONS: Record<string, string> = {
  facebook: "fa-facebook-f", youtube: "fa-youtube", linkedin: "fa-linkedin-in", x: "fa-x-twitter", instagram: "fa-instagram",
};

export default function Footer({ items, settings }: { items: NavItem[]; settings: SiteSettings | null }) {
  const groups = new Map<string, NavItem[]>();
  for (const item of items) {
    const key = item.group || "More";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="row">
              <div className="col-lg-4 col-md-12 col-sm-12 col-12 mb-md-5 mb-sm-4 mb-4">
                <div className="py-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {settings?.footer_logo && <img src={settings.footer_logo} alt="" />}
                </div>
                <>
                  {settings?.full_address && (
                    <div className="f-contact mb-3">
                      <div><i className="fa-solid fa-location-dot px-2"></i></div>
                      <div> {settings.full_address}</div>
                    </div>
                  )}
                  {settings?.contact_email && (
                    <a href={`mailto:${settings.contact_email}`} className="f-contact mb-3">
                      <div><i className="fa-solid fa-envelope px-2"></i></div>
                      <span className="elementor-icon-list-text">{settings.contact_email}</span>
                    </a>
                  )}
                  {settings && settings.social_links.length > 0 && (
                    <div className="social-media">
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
                  )}
                </>
              </div>
              <div className="col-lg-8 col-md-12 col-sm-12 col-12 mb-md-5 mb-sm-4 mb-3">
                <div className="row">
                  {[...groups.entries()].map(([name, links]) => (
                    <div key={name} className="col-lg-3 col-md-3 col-sm-6 col-12 mb-md-5 mb-sm-4 mb-3">
                      <h5>{name}</h5>
                      <ul>
                        {links.map((link) => (
                          <li key={link.id}><SmartLink href={link.href} newTab={link.open_in_new_tab}>{link.title}</SmartLink></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-12 ">
            <p className="copyright">© {new Date().getFullYear()} NetApp</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
