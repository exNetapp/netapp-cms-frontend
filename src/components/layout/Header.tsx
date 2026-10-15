"use client";

import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";
import TopBar from "./TopBar";

interface Props { items: NavItem[]; topbar: NavItem[]; logo: string | null }

export default function Header({ items, topbar, logo }: Props) {
  const path = usePathname() || "/";
  const isActive = (href: string) => href !== "/" && (path === href || path.startsWith(href + "/"));
  return (
    <header>
      <TopBar items={topbar} />
      <nav className="navbar navbar-expand-lg navbar-light res-nav-bg">
        <div className="container-fluid">
          <a className="navbar-brand custom-logo-link" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {logo ? <img src={logo} alt="NetApp Excellerator" /> : <span>NetApp Excellerator</span>}
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
                  aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {items.map((item) =>
                item.children.length > 0 ? (
                  <li key={item.id} className="nav-item dropdown has-megamenu">
                    <a className={`nav-link dropdown-toggle${isActive(item.href) ? " active" : ""}`} href={item.href} role="button">
                      {item.title}
                    </a>
                    <div className="dropdown-menu megamenu" role="menu">
                      <div className="maegamenu-inner">
                        <div className="circle-img"></div>
                        <div className="col-md-12">
                          <div className="row">
                            <div className="col-md-6 col-lg-6 display-col-none"></div>
                            <div className="col-md-6">
                              <div className=" menu-list">
                                <ul className="list-group">
                                  {item.children.map((child) => (
                                    <li key={child.id} className="list-group-item">
                                      <a href={child.href}>
                                        <div className="list-cm">
                                          <div className="cm-icon">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            {child.icon && <img src={child.icon} alt="" />}
                                          </div>
                                          <div>
                                            <div>{child.title}</div>
                                            {child.description && <p>{child.description}</p>}
                                          </div>
                                        </div>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.id} className="nav-item">
                    <a className={`nav-link${isActive(item.href) ? " active" : ""}`} href={item.href}
                       target={item.open_in_new_tab ? "_blank" : undefined} rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}>
                      {item.title}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
