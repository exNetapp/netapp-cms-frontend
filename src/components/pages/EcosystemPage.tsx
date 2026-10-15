"use client";

import { useState, useMemo } from "react";
import type { Cohort, Person, Section, Startup } from "@/lib/types";
import SectionRenderer from "@/components/sections";
import { splitRole } from "@/lib/legacy";
import EcosystemIsotopeInit from "./EcosystemIsotopeInit";

/** Converts a category name into the CSS class Isotope expects (e.g. "Artificial Intelligence" → "artificial-intelligence"). */
function toCssClass(str: string): string {
  return str.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Converts a cohort number into the CSS class Isotope expects (e.g. 14 → "cohort-14"). */
function cohortClass(c: Cohort | null): string {
  return c ? `cohort-${c.number}` : "";
}

/** ─── Startup grid section ─────────────────────────────────────── */
function StartupsSection({ sections }: { sections: Section[] }) {
  const section = sections.find((s) => s.type === "startup_grid" && (s.data as { variant?: string }).variant !== "marquee");
  if (!section) return null;

  const items: Startup[] = section.content.items ?? [];
  const cohorts: Cohort[] = section.content.filters?.cohorts ?? [];
  const categories: string[] = section.content.filters?.categories ?? [];
  const intro = (section.data as { intro?: string }).intro;

  if (!items.length) return null;

  return (
    <section className="show_text grey-bg2 section-space" id="startups">
      {/* Heading */}
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-12 text-center">
            <h2 className="heading2">{section.heading || "Our global success stories"}</h2>
            {intro && <p className="mt-4">{intro}</p>}
          </div>
        </div>
      </div>

      <div>
        {/* Filters */}
        <div className="fillter">
          <div className="container">
            {/* Category button filters */}
            <div className="filter-btn-wrap filter-button-group">
              <div>
                <button className="btn active" data-filter="*">All</button>
                {categories.map((cat) => (
                  <button key={cat} className="btn" data-filter={`.${toCssClass(cat)}`}>{cat}</button>
                ))}
              </div>
              <div>
                <button className="btn button2" data-filter=".ExcellerateHER">ExcellerateHER</button>
              </div>
            </div>

            {/* Category mobile select */}
            <select className="form-select filters-select mb-3" aria-label="Filter by category">
              <option value="*">All</option>
              {categories.map((cat) => (
                <option key={cat} value={`.${toCssClass(cat)}`}>{cat}</option>
              ))}
            </select>

            {/* Cohort select */}
            <div className="col-md-12 col-lg-4 col-sm-12 col-12">
              <div className="select-wrap">
                <select className="form-select cohort-filters mb-5" aria-label="Filter by cohort">
                  <option value="*">All Cohorts</option>
                  {cohorts.map((c) => (
                    <option key={c.number} value={`.cohort-${c.number}`}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Isotope grid */}
            <div className="filter-grid">
              <div className="row" id="porfolio-list">
                {items.map((startup) => {
                  const catCls = toCssClass(startup.category);
                  const cohCls = cohortClass(startup.cohort);
                  const herCls = startup.is_excellerate_her ? " ExcellerateHER" : "";
                  return (
                    <div
                      key={startup.slug}
                      className={`col-lg-4 col-md-4 col-sm-6 col-12 ${cohCls} ${catCls}${herCls} mb-4`}
                    >
                      <div className="potfolio-wraper">
                        <div className="block-content">
                          <div>
                            {startup.cohort && (
                              <span className="badge rounded-pill bg-light text-dark">{startup.cohort.label}</span>
                            )}{" "}
                            {startup.category && (
                              <span className="badge rounded-pill bg-light text-dark">{startup.category}</span>
                            )}
                          </div>
                          <div className="porfolio-detail">
                            <div className="porfolio-logo">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              {startup.logo && <img src={startup.logo} alt={startup.name} />}
                            </div>
                            <div className="overlay-content">
                              <div>
                                <p>{startup.short_description}</p>
                                {startup.website_url && (
                                  <a href={startup.website_url} target="_blank" rel="noopener noreferrer" className="eco-startups">
                                    <i className="fa-solid fa-up-right-from-square fa-xl"></i>
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <EcosystemIsotopeInit />
    </section>
  );
}

/** ─── Mentors section ──────────────────────────────────────────── */
function MentorsSection({ sections }: { sections: Section[] }) {
  const section = sections.find((s) => s.type === "team_grid" && s.heading?.toLowerCase().includes("mentor"));
  if (!section) return null;

  const people: Person[] = section.content.items ?? [];
  if (!people.length) return null;

  return (
    <section className="section-space pb-1" id="mentors">
      <div className="container">
        <div className="row mb-3">
          <div className="col-md-12">
            <h2 className="heading2">{section.heading || "Mentors"}</h2>
          </div>
        </div>
        <div className="row">
          {people.map((person) => (
            <div key={person.name} className="col-lg-2 col-md-3 col-sm-3 col-6">
              <div className="box-wraper mb-lg-4 mb-md-4 mb-sm-4 mb-3">
                <div className="box-t2">
                  <div className="grey-bg3 image-holder">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {person.photo && <img src={person.photo} alt={person.name} />}
                  </div>
                  {person.linkedin_url && (
                    <div className="linkdin-icon">
                      <a href={person.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>
                        <i className="fa-brands fa-linkedin-in"></i>
                      </a>
                    </div>
                  )}
                </div>
                <div className="t-title">{person.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** ─── Team section ─────────────────────────────────────────────── */
function TeamSection({ sections }: { sections: Section[] }) {
  const section = sections.find(
    (s) => s.type === "team_grid" && !s.heading?.toLowerCase().includes("mentor")
  );
  if (!section) return null;

  const people: Person[] = section.content.items ?? [];
  if (!people.length) return null;

  return (
    <section className="section-space" id="teams">
      <div className="container">
        <div className="row mb-3">
          <div className="col-md-12">
            <h2 className="heading2">{section.heading || "Team"}</h2>
          </div>
        </div>
        <div className="row">
          {people.map((person) => {
            const [first, rest] = splitRole(person.role || "");
            return (
              <div key={person.name} className="col-md-3 col-sm-6 col-6">
                <div className="box-wraper mb-3">
                  <div className="box-t">
                    <div className="purple-bg image-holder">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {person.photo && <img src={person.photo} alt={person.name} />}
                    </div>
                    {person.linkedin_url && (
                      <div className="linkdin-icon">
                        <a href={person.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>
                          <i className="fa-brands fa-linkedin-in"></i>
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="t-title">{person.name}</div>
                  <div className="t-sub-title">
                    {first && (rest || person.company) && !first.endsWith(",") ? `${first},` : first}
                    {(rest || person.company) && <div>{rest || person.company}</div>}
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

/** ─── Ecosystem page root ──────────────────────────────────────── */
export default function EcosystemPage({ sections }: { sections: Section[] }) {
  const hero = sections.find((s) => s.type === "hero");

  return (
    <>
      {/* Custom black header + ecosystem banner + sticky nav tabs */}
      {hero ? (
        <SectionRenderer section={hero} index={0} isHome={false} pageSlug="ecosystem" />
      ) : (
        <section className="section-space huge-mt black-bg">
          <div className="container">
            <div className="col-md-12 text-white res-text-center">
              <h1 className="innerpage-main-heading text-white">Ecosystem</h1>
              <p className="text-white">The circle that sparks change.</p>
            </div>
          </div>
        </section>
      )}

      <section className="ecosystem-banner"></section>

      {/* Sticky section-jump tabs */}
      <section className="py-2 black-bg ecosystem-navbar">
        <div className="container">
          <div className="col-md-12 text-white res-text-center">
            <div className="custom-tabs-wrap">
              <div className="custom-tabs">
                <a className="btn active" href="#startups">Startups</a>
                <a className="btn" href="#mentors">Mentors</a>
                <a className="btn" href="#teams">Team</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StartupsSection sections={sections} />
      <MentorsSection sections={sections} />
      <TeamSection sections={sections} />
    </>
  );
}
